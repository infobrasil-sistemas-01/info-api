import { Test, TestingModule } from '@nestjs/testing';
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { TenantConnectionService } from 'src/infra/database/tenant-connection.service';

describe('ProductService', () => {
  let service: ProductService;
  let mockTenantConnection: any;

  const mockTransaction = {
    query: jest.fn(),
    commit: jest.fn((cb: Function) => cb(null)),
    rollback: jest.fn((cb: Function) => cb(null)),
  };

  const mockConnection = {
    query: jest.fn(),
    startTransaction: jest.fn((cb: Function) => cb(null, mockTransaction)),
  };

  beforeAll(async () => {
    mockTenantConnection = {
      getConnection: jest.fn().mockResolvedValue(mockConnection),
      releaseConnection: jest.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductService,
        { provide: TenantConnectionService, useValue: mockTenantConnection },
      ],
    }).compile();

    service = module.get<ProductService>(ProductService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('get', () => {
    it('should return paginated products', async () => {
      const mockProducts = [
        { PRO_CODIGO: 1, PRO_DESCRICAO: 'Product 1' },
        { PRO_CODIGO: 2, PRO_DESCRICAO: 'Product 2' },
      ];
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, mockProducts);
        },
      );

      const result = await service.get('cred-1', 1, 1, 10);

      expect(result.data).toEqual(mockProducts);
      expect(result.total).toBeUndefined();
    });

    it('should query and return total count when includeCount is true', async () => {
      const mockProducts = [{ PRO_CODIGO: 1, PRO_DESCRICAO: 'Product 1' }];
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          if (query.includes('COUNT(*)')) {
            callback(null, [{ TOTAL: 42 }]);
          } else {
            callback(null, mockProducts);
          }
        },
      );

      const result = await service.get(
        'cred-1',
        1,
        1,
        10,
        1,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        true,
      );

      expect(result.data).toEqual(mockProducts);
      expect(result.total).toBe(42);
    });

    it('should apply group filter when provided', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, []);
        },
      );

      await service.get('cred-1', 1, 1, 10, 1, 5);

      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining('P.GRU_CODIGO = ?'),
        expect.arrayContaining([10, 0, 1, 5]),
        expect.any(Function),
      );
    });

    it('should throw BadRequestException when search has less than 3 characters', async () => {
      await expect(
        service.get(
          'cred-1',
          1,
          1,
          10,
          1,
          undefined,
          undefined,
          undefined,
          'ab',
        ),
      ).rejects.toThrow(BadRequestException);
    });

    it('should apply search filter when provided with 3+ characters', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, []);
        },
      );

      await service.get(
        'cred-1',
        1,
        1,
        10,
        1,
        undefined,
        undefined,
        undefined,
        'abc',
      );

      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining('P.PRO_DESCRICAO LIKE ?'),
        expect.arrayContaining([10, 0, 1, '%abc%']),
        expect.any(Function),
      );
    });

    it('should throw BadRequestException when startDateAlteracao is greater than endDateAlteracao', async () => {
      await expect(
        service.get(
          'cred-1',
          1,
          1,
          10,
          1,
          undefined,
          undefined,
          undefined,
          undefined,
          '2026-02-01',
          '2026-01-01',
        ),
      ).rejects.toThrow(
        new BadRequestException(
          'Data inicial deve ser menor que a data final.',
        ),
      );
    });

    it('should apply date filter with WHERE when no other filters are provided', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, []);
        },
      );

      await service.get(
        'cred-1',
        1,
        1,
        10,
        1,
        undefined,
        undefined,
        undefined,
        undefined,
        '2026-01-01',
        '2026-01-31',
      );

      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining('WHERE E.EST_DTALTERACAO BETWEEN ? AND ?'),
        expect.arrayContaining(['2026-01-01', '2026-01-31']),
        expect.any(Function),
      );
    });

    it('should apply date filter with AND when other filters are provided', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, []);
        },
      );

      await service.get(
        'cred-1',
        1,
        1,
        10,
        1,
        2,
        undefined,
        undefined,
        undefined,
        '2026-01-01',
        '2026-01-31',
      );

      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining('AND E.EST_DTALTERACAO BETWEEN ? AND ?'),
        expect.arrayContaining(['2026-01-01', '2026-01-31']),
        expect.any(Function),
      );
    });

    it('should include EST_DTALTERACAO in SELECT query', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, []);
        },
      );

      await service.get('cred-1', 1, 1, 10);

      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining('E.EST_DTALTERACAO'),
        expect.anything(),
        expect.any(Function),
      );
    });

    it('should throw error when connection query fails', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(new Error('DB error'), null);
        },
      );

      await expect(service.get('cred-1', 1, 1, 10)).rejects.toThrow('DB error');
    });
  });

  describe('getById', () => {
    it('should return product by id', async () => {
      const mockProduct = { PRO_CODIGO: 1, PRO_DESCRICAO: 'Test Product' };
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, [mockProduct]);
        },
      );

      const result = await service.getById('cred-1', 1, 1);

      expect(result).toEqual(mockProduct);
    });
  });

  describe('getUnique', () => {
    it('should return product by id', async () => {
      const mockProduct = { PRO_CODIGO: 1, PRO_DESCRICAO: 'Test Product' };
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, [mockProduct]);
        },
      );

      const result = await service.getUnique('cred-1', 1, 1);

      expect(result).toEqual(mockProduct);
    });

    it('should return product by codigoBar when provided', async () => {
      const mockProduct = { PRO_CODIGO: 1, PRO_CODIGOBAR: 123456 };
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, [mockProduct]);
        },
      );

      const result = await service.getUnique('cred-1', 1, undefined, 123456);

      expect(result).toEqual(mockProduct);
    });

    it('should include cost and fiscal purchase columns in get SELECT query', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, []);
        },
      );

      await service.get('cred-1', 1, 1, 10);

      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining(
          'P.PRO_PRCCOMPRA, P.PRO_PRCCUSTO, P.PRO_PRCCOMPRAFISCAL, P.PRO_CUSTOFISCAL',
        ),
        expect.anything(),
        expect.any(Function),
      );
      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining('P.CRE_CODIGO, CR.CRE_NOME'),
        expect.anything(),
        expect.any(Function),
      );
      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining(
          'LEFT JOIN credores CR ON P.CRE_CODIGO = CR.CRE_CODIGO',
        ),
        expect.anything(),
        expect.any(Function),
      );
    });

    it('should include supplier columns and join in getById query', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, [{ PRO_CODIGO: 1 }]);
        },
      );

      await service.getById('cred-1', 1, 10);

      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining('P.CRE_CODIGO, CR.CRE_NOME'),
        expect.anything(),
        expect.any(Function),
      );
      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining(
          'LEFT JOIN credores CR ON P.CRE_CODIGO = CR.CRE_CODIGO',
        ),
        expect.anything(),
        expect.any(Function),
      );
    });

    it('should include all aligned columns and LEFT JOINs in getUnique query', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, [{ PRO_CODIGO: 1 }]);
        },
      );

      await service.getUnique('cred-1', 1, 10, undefined, 2);

      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining(
          'E.EST_ATUAL, E.EST_APOIO, PRO_PRECO2 PRECO, E.EST_DTALTERACAO, P.PRO_PRCCOMPRA, P.PRO_PRCCUSTO, P.PRO_PRCCOMPRAFISCAL, P.PRO_CUSTOFISCAL',
        ),
        expect.anything(),
        expect.any(Function),
      );
      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining('P.CRE_CODIGO, CR.CRE_NOME'),
        expect.anything(),
        expect.any(Function),
      );
      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining(
          'LEFT JOIN marcas M ON P.MAR_CODIGO = M.MAR_CODIGO',
        ),
        expect.anything(),
        expect.any(Function),
      );
      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining(
          'LEFT JOIN grupospro G ON P.GRU_CODIGO = G.GRU_CODIGO',
        ),
        expect.anything(),
        expect.any(Function),
      );
      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining(
          'P.PRO_ESPECIFICACAO, P.PRO_ALTURA, P.PRO_LARGURA, P.PRO_COMPRIMENTO, P.PRO_PESO, P.PRO_COR',
        ),
        expect.anything(),
        expect.any(Function),
      );
      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining(
          'LEFT JOIN credores CR ON P.CRE_CODIGO = CR.CRE_CODIGO',
        ),
        expect.anything(),
        expect.any(Function),
      );
    });

    it('should return database result directly in getUnique pass-through', async () => {
      const mockRawProduct = {
        PRO_CODIGO: 101,
        PRO_ESPECIFICACAO: 'Descrição detalhada do produto',
        PRO_COR: 'Azul',
        PRO_ALTURA: 15.5,
        PRO_LARGURA: 20.0,
        PRO_COMPRIMENTO: 30.25,
        PRO_PESO: 1.75,
      };

      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, [mockRawProduct]);
        },
      );

      const result = await service.getUnique('cred-1', 1, 101);

      expect(result).toEqual(mockRawProduct);
    });
  });

  describe('getStock', () => {
    it('should return products with aggregated multi-store stocks', async () => {
      const mockProducts = [
        { PRO_CODIGO: '101', PRO_CODIGOBAR: '7891', PRO_DESCRICAO: 'Arroz' },
        { PRO_CODIGO: '102', PRO_CODIGOBAR: '7892', PRO_DESCRICAO: 'Feijao' },
      ];
      const mockStocks = [
        { PRO_CODIGO: '101', LOJ_CODIGO: 1, EST_ATUAL: 10, EST_APOIO: 2 },
        { PRO_CODIGO: '101', LOJ_CODIGO: 2, EST_ATUAL: 15, EST_APOIO: 0 },
        { PRO_CODIGO: '102', LOJ_CODIGO: 1, EST_ATUAL: 8, EST_APOIO: 1 },
      ];

      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          if (query.includes('FROM produtos P')) {
            callback(null, mockProducts);
          } else if (query.includes('FROM estoque E')) {
            callback(null, mockStocks);
          }
        },
      );

      const result = await service.getStock('cred-1', 1, 50);

      expect(result.data).toHaveLength(2);
      expect(result.data[0]).toEqual({
        PRO_CODIGO: '101',
        PRO_CODIGOBAR: '7891',
        PRO_DESCRICAO: 'Arroz',
        STOCKS: [
          { LOJ_CODIGO: 1, EST_ATUAL: 10, EST_APOIO: 2 },
          { LOJ_CODIGO: 2, EST_ATUAL: 15, EST_APOIO: 0 },
        ],
      });
      expect(result.data[1]).toEqual({
        PRO_CODIGO: '102',
        PRO_CODIGOBAR: '7892',
        PRO_DESCRICAO: 'Feijao',
        STOCKS: [{ LOJ_CODIGO: 1, EST_ATUAL: 8, EST_APOIO: 1 }],
      });
      expect(result.total).toBeUndefined();
    });

    it('should return empty list when no products match', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, []);
        },
      );

      const result = await service.getStock('cred-1', 1, 50);

      expect(result.data).toEqual([]);
      expect(mockConnection.query).toHaveBeenCalledTimes(1);
    });

    it('should include total count when includeCount is true', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          if (query.includes('COUNT(*)')) {
            callback(null, [{ TOTAL: 120 }]);
          } else if (query.includes('FROM produtos P')) {
            callback(null, [{ PRO_CODIGO: '101', PRO_DESCRICAO: 'Arroz' }]);
          } else {
            callback(null, []);
          }
        },
      );

      const result = await service.getStock(
        'cred-1',
        1,
        50,
        undefined,
        undefined,
        undefined,
        undefined,
        true,
      );

      expect(result.total).toBe(120);
      expect(result.data[0].STOCKS).toEqual([]);
    });

    it('should filter by storeId in Phase 2 when provided', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          if (query.includes('FROM produtos P')) {
            callback(null, [{ PRO_CODIGO: '101', PRO_DESCRICAO: 'Arroz' }]);
          } else if (query.includes('FROM estoque E')) {
            callback(null, [
              { PRO_CODIGO: '101', LOJ_CODIGO: 3, EST_ATUAL: 5, EST_APOIO: 0 },
            ]);
          }
        },
      );

      await service.getStock('cred-1', 1, 50, 3);

      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining('AND E.LOJ_CODIGO = ?'),
        ['101', 3],
        expect.any(Function),
      );
    });

    it('should throw BadRequestException when search has less than 3 chars', async () => {
      await expect(
        service.getStock('cred-1', 1, 50, undefined, 'ab'),
      ).rejects.toThrow('Pesquisa precisa ter pelo menos 3 caracteres.');
    });

    it('should throw BadRequestException when startDateAlteracao is greater than endDateAlteracao', async () => {
      await expect(
        service.getStock(
          'cred-1',
          1,
          50,
          undefined,
          undefined,
          '2026-02-01',
          '2026-01-01',
        ),
      ).rejects.toThrow('Data inicial deve ser menor que a data final.');
    });
  });

  describe('FAILING: product search edge cases', () => {
    it('should throw BadRequestException when page number is less than 1', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(null, []);
        },
      );

      await expect(service.get('cred-1', 1, 0, 10)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should throw error when connection is lost during query', async () => {
      mockConnection.query.mockImplementation(
        (query: string, params: any[], callback: Function) => {
          callback(new Error('Connection lost'), null);
        },
      );

      await expect(service.get('cred-1', 1, 1, 10)).rejects.toThrow(
        'Connection lost',
      );
    });
  });

  describe('create', () => {
    it('should generate PRO_CODIGO via GEN_CODIGOPRO when omitted and fallback PRO_DESCFISCAL', async () => {
      mockTransaction.query.mockImplementation(
        (sql: string, params: any[], cb: Function) => {
          if (sql.includes('GEN_ID(GEN_CODIGOPRO, 1)')) {
            return cb(null, [{ ID: 5501 }]);
          }
          if (sql.startsWith('INSERT INTO PRODUTOS')) {
            return cb(null, []);
          }
          if (sql.includes('FROM PRODUTOS')) {
            return cb(null, [
              {
                PRO_CODIGO: '5501',
                PRO_DESCRICAO: 'CABO FLEXIVEL 2.5MM',
                PRO_DESCFISCAL: 'CABO FLEXIVEL 2.5MM',
                GRU_CODIGO: 10,
              },
            ]);
          }
          return cb(null, []);
        },
      );

      const result = await service.create('cred-1', 19, {
        PRO_DESCRICAO: 'CABO FLEXIVEL 2.5MM',
        GRU_CODIGO: 10,
        MAR_CODIGO: 1,
        CRE_CODIGO: 0,
        PRO_UNIDADE: 'UN',
        PRO_SITUACAO: 'A',
        PRO_TIPO: 'P',
        PRO_TIPOITEM: '00',
        GEN_CODIGO: 94,
        PRO_TABELA: 'S',
        PRO_PESO: 0,
      });

      expect(result.PRO_CODIGO).toBe('5501');
      expect(result.PRO_DESCFISCAL).toBe('CABO FLEXIVEL 2.5MM');
      expect(mockTransaction.commit).toHaveBeenCalled();
    });

    it('should throw ConflictException when explicit PRO_CODIGO already exists', async () => {
      mockTransaction.query.mockImplementationOnce(
        (_sql: string, _params: any[], cb: Function) => {
          cb(null, [{ PRO_CODIGO: '7891234567890' }]);
        },
      );

      await expect(
        service.create('cred-1', 19, {
          PRO_CODIGO: '7891234567890',
          PRO_DESCRICAO: 'CABO FLEXIVEL 2.5MM',
          GRU_CODIGO: 10,
          MAR_CODIGO: 1,
          CRE_CODIGO: 0,
          PRO_UNIDADE: 'UN',
          PRO_SITUACAO: 'A',
          PRO_TIPO: 'P',
          PRO_TIPOITEM: '00',
          GEN_CODIGO: 94,
          PRO_TABELA: 'S',
          PRO_PESO: 0,
        }),
      ).rejects.toThrow(ConflictException);
      expect(mockTransaction.rollback).toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('should update PRODUTOS fields including inactivation PRO_SITUACAO = I', async () => {
      mockTransaction.query.mockImplementation(
        (sql: string, _params: any[], cb: Function) => {
          if (sql.startsWith('SELECT FIRST 1 PRO_CODIGO FROM PRODUTOS')) {
            return cb(null, [{ PRO_CODIGO: '5501' }]);
          }
          if (sql.startsWith('UPDATE PRODUTOS')) {
            return cb(null, []);
          }
          return cb(null, [{ PRO_CODIGO: '5501', PRO_SITUACAO: 'I' }]);
        },
      );

      const result = await service.update('cred-1', 19, '5501', {
        PRO_SITUACAO: 'I',
      });

      expect(result.PRO_SITUACAO).toBe('I');
      expect(mockTransaction.commit).toHaveBeenCalled();
    });

    it('should throw NotFoundException when product does not exist', async () => {
      mockTransaction.query.mockImplementationOnce(
        (_sql: string, _params: any[], cb: Function) => cb(null, []),
      );

      await expect(
        service.update('cred-1', 19, '99999', { PRO_SITUACAO: 'I' }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('updatePrices', () => {
    it('should update ESTOQUE prices per store without touching stock balances', async () => {
      mockTransaction.query.mockImplementation(
        (sql: string, params: any[], cb: Function) => {
          if (sql.includes('FROM PRODUTOS')) {
            return cb(null, [{ PRO_CODIGO: '5501' }]);
          }
          if (sql.includes('SELECT FIRST 1 EST_NUMERO FROM ESTOQUE')) {
            return cb(null, [{ EST_NUMERO: 100 }]);
          }
          if (sql.startsWith('UPDATE ESTOQUE')) {
            expect(sql).not.toContain('EST_ATUAL');
            expect(sql).not.toContain('EST_APOIO');
            expect(sql).not.toContain('EST_FISICO');
            return cb(null, []);
          }
          return cb(null, [
            {
              LOJ_CODIGO: params[1],
              PRO_PRECO1: 29.9,
              EST_DTALTERACAO: '2026-12-28',
            },
          ]);
        },
      );

      const result = await service.updatePrices('cred-1', 1, 'M2M', 19, '5501', {
        PRECOS: [{ LOJ_CODIGO: 1, PRO_PRECO1: 29.9 }],
      });

      expect(result.PRO_CODIGO).toBe('5501');
      expect(result.PRECOS).toHaveLength(1);
      expect(mockTransaction.commit).toHaveBeenCalled();
    });

    it('should throw ForbiddenException when H2M operator tries to update another store', async () => {
      await expect(
        service.updatePrices('cred-1', 1, 'H2M', 19, '5501', {
          PRECOS: [{ LOJ_CODIGO: 2, PRO_PRECO1: 29.9 }],
        }),
      ).rejects.toThrow(ForbiddenException);
    });
  });
});
