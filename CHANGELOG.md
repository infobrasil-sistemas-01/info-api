# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [1.22.7](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.22.6...v1.22.7) (2026-12-30)


### Bug Fixes

* **order-item:** require storeId query param for M2M and enforce H2M store isolation ([8f85ed5](https://github.com/infobrasil-sistemas-01/info-api/commit/8f85ed5c3e0435aa591e333bf57a0622babc5a8a))

## [1.22.6](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.22.5...v1.22.6) (2026-12-30)


### Features

* **tax-status-code:** add GET /tax-status-code endpoint for CST_IBSCBS ([193e273](https://github.com/infobrasil-sistemas-01/info-api/commit/193e273a534e04305d64c948e9792de41b219853))

## [1.22.5](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.22.4...v1.22.5) (2026-12-30)


### Features

* **cost-center:** add GET /cost-centers endpoint with RBAC permission and template support ([aa4f838](https://github.com/infobrasil-sistemas-01/info-api/commit/aa4f8383220559f46804c2df2ad9305d12b5e29e))

## [1.22.4](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.22.2...v1.22.4) (2026-12-30)


### Features

* **account-payable:** add costCenterId, payment date range filters and extended fields ([efa05ac](https://github.com/infobrasil-sistemas-01/info-api/commit/efa05ac4d916525049eb7b97f993b933049b207d))
* **integration-request:** add scope expansion request type for active users ([1bf307e](https://github.com/infobrasil-sistemas-01/info-api/commit/1bf307e2eb2a749e8701d61977000a2f7041c9c1))
* **tax-classification:** add IBS/CBS tax classification endpoint with @SkipPlanLimit ([eba810c](https://github.com/infobrasil-sistemas-01/info-api/commit/eba810c30c7deb70379dd439479080dead887320))


### Bug Fixes

* **admin:** add tax-classifications label to role permission modal ([deaac10](https://github.com/infobrasil-sistemas-01/info-api/commit/deaac10dc3bb033a36f54ed7fd039f79c212be5c))
* **client-panel:** align ScopeExpansion catalog prefixes and translations with permissions catalog ([73d591f](https://github.com/infobrasil-sistemas-01/info-api/commit/73d591f6082c8b7a28560db162de64d3eff6d088))
* **client-panel:** move scope expansion panel directly below action button ([1bdfa0c](https://github.com/infobrasil-sistemas-01/info-api/commit/1bdfa0c697f3d6dbfa3ce13c09f525939a5fcf34))
* **swagger:** adapt Swagger UI theme and header to system color scheme ([e6d9aa7](https://github.com/infobrasil-sistemas-01/info-api/commit/e6d9aa77e80b5a8d159195f4a309c08ae09248f6))

## [1.22.2](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.22.1...v1.22.2) (2026-12-28)

## [1.22.1](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.22.0...v1.22.1) (2026-12-28)


### Features

* **financial:** add create and update endpoints for account-receivable and account-payable ([ac2887d](https://github.com/infobrasil-sistemas-01/info-api/commit/ac2887d2237ae18af4a34e87e2172c4ecd999f72))

## [1.22.0](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.21.4...v1.22.0) (2026-12-28)


### Features

* **client:** include CLI_CELULAR, CLI_CELULAR2, CLI_FAX and CLI_WHATSEXPLICEN in client responses ([7c4ac03](https://github.com/infobrasil-sistemas-01/info-api/commit/7c4ac03c4ac62a92cb32d26a47b0517e35e3c772))
* **product:** add product creation, update, and store prices endpoints ([be0a41e](https://github.com/infobrasil-sistemas-01/info-api/commit/be0a41e7aab39ba6031d23b7a8968a0a723c9d92))


### Bug Fixes

* **client:** remove CLI_WHATSEXPLICEN from client responses ([99bc305](https://github.com/infobrasil-sistemas-01/info-api/commit/99bc30519b6c9b46c9504682d3cde603dd25ea72))

## [1.21.4](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.21.3...v1.21.4) (2026-12-01)


### Bug Fixes

* PRO_OBS on GET /proposals ([2dc309c](https://github.com/infobrasil-sistemas-01/info-api/commit/2dc309c458eeb6e1d3d6ce296f1b71dbff697415))

## [1.21.3](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.21.2...v1.21.3) (2026-11-27)


### Features

* **proposal:** add proposals permissions to request form, role management and sync script ([f5f5e4d](https://github.com/infobrasil-sistemas-01/info-api/commit/f5f5e4d1c4d5d41dfaed9bea0f3d3c0856018a9f))
* **proposal:** calculate IPR_MARGEMLUCROCOMPRA and IPR_MARGEMLUCROCUSTO automatically ([bd22efb](https://github.com/infobrasil-sistemas-01/info-api/commit/bd22efb513bd45c46ec2367e0995bfaf7d98b691))
* **proposal:** populate IPR_PRCVENDADIA, IPR_PRCCUSTO and IPR_PRCCOMPRA from product and stock ([d188548](https://github.com/infobrasil-sistemas-01/info-api/commit/d188548533b55a74a5080dda8e02b2cc318f662b))


### Bug Fixes

* **proposal:** accept numeric price table (1-12) and status, default PRO_PRECO to 1 ([943596a](https://github.com/infobrasil-sistemas-01/info-api/commit/943596a628caba0fdeefb10b26de28b72c22e38b))
* **proposal:** initialize proposal totals at zero and enforce SIT_CODIGO = 1 for trigger compatibility ([3c9cb70](https://github.com/infobrasil-sistemas-01/info-api/commit/3c9cb703bdf5378eacd4de2cfc78bd4d9ccee82d))
* **proposal:** resolve PRO_OBS and PRO_INFADICIONAIS BLOB fields on read ([4624212](https://github.com/infobrasil-sistemas-01/info-api/commit/462421297f4d5e23afe09172fd95802467450455))

## [1.21.2](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.21.1...v1.21.2) (2026-11-25)


### Features

* **proposal:** add proposals CRUD (without DELETE) for PROPOSTAS and ITENSPRO ([4755569](https://github.com/infobrasil-sistemas-01/info-api/commit/4755569ddcb39c122c86ffc7eef3ef60531b1bc0))

## [1.21.1](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.21.0...v1.21.1) (2026-11-19)


### Features

* **client:** adjustments on webhook tab ([46cb2fe](https://github.com/infobrasil-sistemas-01/info-api/commit/46cb2fe32abcf732b2306114f472923dfc56968e))
* **webhook:** implement durable postgresql state store for webhook cdc deduplication ([4b300d4](https://github.com/infobrasil-sistemas-01/info-api/commit/4b300d4f599025ef34efc19ad9c073434370f546))
* **webhook:** standardize webhook payloads to match ERP Portuguese response DTOs ([994004d](https://github.com/infobrasil-sistemas-01/info-api/commit/994004dbaa41c6768131761fed0f2b154c445901))
* **webhook:** standardize webhook payloads to match ERP Portuguese response DTOs ([20ea86a](https://github.com/infobrasil-sistemas-01/info-api/commit/20ea86ae67c7d53d6fb89e4f2d1d7a5bc7962e27))


### Bug Fixes

* **webhook:** resolve duplicate merge artifacts in webhook worker service ([8a98d9e](https://github.com/infobrasil-sistemas-01/info-api/commit/8a98d9e47160ed2800e41939dda687d031dcbada))

## [1.21.0](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.13...v1.21.0) (2026-11-18)


### Features

* **portal:** add interactive webhook schema inspector with json schema and typescript export ([4992f55](https://github.com/infobrasil-sistemas-01/info-api/commit/4992f5556ea278eae94f1d8272c6157a3e644d1e))
* **webhook:** add stock table cdc with multi-table prices and checksum deduplication ([5bd5de8](https://github.com/infobrasil-sistemas-01/info-api/commit/5bd5de87ae79be44751b9f15fb5f3613a45762bb))
* **webhook:** enrich notification payloads and optimize firebird queries ([14873fa](https://github.com/infobrasil-sistemas-01/info-api/commit/14873fa4e221b938d3f91196026083ae4174a7eb))
* **webhook:** implement cdc mutation watermark for deliveries and accounts ([876e269](https://github.com/infobrasil-sistemas-01/info-api/commit/876e269cd3aa9262333e59e8a72c0e1eb25c1309))
* **webhook:** require synchronous cold-start anchoring and prevent historical replay ([c0ad5cc](https://github.com/infobrasil-sistemas-01/info-api/commit/c0ad5ccf5de9e14d6f400ea93e50fba7f4b2cf4b))


### Bug Fixes

* /webhook/me return ([7eecd40](https://github.com/infobrasil-sistemas-01/info-api/commit/7eecd4030a732e07f146c5adba699c8f0ee0ddf6))
* add detach on webhook worker functions ([9b27de4](https://github.com/infobrasil-sistemas-01/info-api/commit/9b27de4d880249c5c49062d8d4252070e12a18cf))
* timestamp verification on webhook by orders && products ([fad7908](https://github.com/infobrasil-sistemas-01/info-api/commit/fad7908b6b4516cef83ad8ad61331bb61d9d4aeb))
* timezone conversion on webhook events verification ([2d65fdd](https://github.com/infobrasil-sistemas-01/info-api/commit/2d65fdde43ac8bbe5ffa352c69b5d9aa4a496fb7))
* webhook badges design ([2a416da](https://github.com/infobrasil-sistemas-01/info-api/commit/2a416da816a86f383eecae32a1ddc698d62527b3))
* **webhook:** add idempotent event filter and cursor push on duplicate batches ([f142930](https://github.com/infobrasil-sistemas-01/info-api/commit/f142930db473b4e656f14c1b94c75776ff23598f))
* **webhook:** align product and receivable queries strictly with canonical erp schema ([3a6770d](https://github.com/infobrasil-sistemas-01/info-api/commit/3a6770db90788f921a2928ec725220930cfa68cf))
* **webhook:** migrate cursor ids to bigint and make delivery enqueuing atomic ([1d2e988](https://github.com/infobrasil-sistemas-01/info-api/commit/1d2e988288ca6a0d27d729cdf8d9609188e22a7c))
* **webhook:** remove nonexistent PRO_REFERENCIA column and schema field ([4447386](https://github.com/infobrasil-sistemas-01/info-api/commit/444738600847011d8193b905107a759741865c9b))
* **webhook:** restore composite date and time tracking for product cdc ([019012d](https://github.com/infobrasil-sistemas-01/info-api/commit/019012d2210a037f4ff1b39bf53441adec447378))

## [1.20.13](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.12...v1.20.13) (2026-11-17)


### Features

* add wathcdog.sh ([80083b2](https://github.com/infobrasil-sistemas-01/info-api/commit/80083b240db225f9c6c5038f4456adac09280930))
* CLI_OBS on /client endpoints ([1499dc2](https://github.com/infobrasil-sistemas-01/info-api/commit/1499dc2283d66a16132a81c60922291092b4ef03))
* **deploy:** unify image tag for zero-rebuild worker and add webhook circuit breaker ([7520f88](https://github.com/infobrasil-sistemas-01/info-api/commit/7520f887f200a67774072aec803308fd6df034a2))
* return expires_in on POST /auth/login ([767afcd](https://github.com/infobrasil-sistemas-01/info-api/commit/767afcd1aca07c3b4b20a813ed36efc8fd89d100))
* **ui:** add customer webhooks self-service dashboard and admin telemetry card ([bb0dfa4](https://github.com/infobrasil-sistemas-01/info-api/commit/bb0dfa494a5fbfb4d5d668151e9eb396a28723c3))
* **webhook:** add RBAC-tied event scopes, anti-SSRF DNS protection and circuit breaker ([c69cee5](https://github.com/infobrasil-sistemas-01/info-api/commit/c69cee5f76706cea030dbc84e3b0948268f81f14))
* **webhooks:** multi-domain webhooks engine, isolated worker, admin metrics and HMAC security ([bdcae79](https://github.com/infobrasil-sistemas-01/info-api/commit/bdcae79bd5a0453655aef8928734c3a4495c61d3))


### Bug Fixes

* **client:** cast CLI_CPF_CNPJ to avoid Firebird string truncation on search ([3c8b5d4](https://github.com/infobrasil-sistemas-01/info-api/commit/3c8b5d4af6536f825f2dfa0c37274dd79ecd03e8))
* **product:** remove DTO pageSize limit and persist swagger authorization ([bc407c6](https://github.com/infobrasil-sistemas-01/info-api/commit/bc407c6054716ce30dcf3ea47e3adb3d044b99b3))
* webhook counter on admin dashboard ([fffe6ec](https://github.com/infobrasil-sistemas-01/info-api/commit/fffe6ecb06c0a4a90c2bb44309c9c2f8d4633dfa))

## [1.20.12](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.11...v1.20.12) (2026-11-12)


### Features

* GET /products/stock ([cc32c07](https://github.com/infobrasil-sistemas-01/info-api/commit/cc32c075c535167c6ff2eb8bd170c84cde165e31))
* **production-order:** align POST payload nomenclatures with POST /orders pattern ([e9cb99d](https://github.com/infobrasil-sistemas-01/info-api/commit/e9cb99d2c21600cdc6265255490ae195583cac94))
* **production-order:** enforce required items array and convert date/time to UTC-3 ([e532377](https://github.com/infobrasil-sistemas-01/info-api/commit/e532377ad1ba11638d8ab65a0ab444d486615310))
* return more data on GET product by id ([256c03d](https://github.com/infobrasil-sistemas-01/info-api/commit/256c03dace032af295a165ce4ad8a408ebb9fb41))


### Bug Fixes

* **delivery:** remove IVD_NUMERO from POST items payload as it is generated by database ([2e8bc81](https://github.com/infobrasil-sistemas-01/info-api/commit/2e8bc8125977d6005581c95d6d0cc365636b4d0d))
* **deploy:** decouple autoheal from api containers and increase healthcheck tolerance ([5693284](https://github.com/infobrasil-sistemas-01/info-api/commit/5693284575dd1718dec9b8be37e8db639987b2d6))
* **guides:** preserve line breaks and formatting in JSON payload block of production order guide PDF ([cc545a8](https://github.com/infobrasil-sistemas-01/info-api/commit/cc545a80509434b738a691df31edb4e9d09a7bf9))
* swagger ([2c58d9b](https://github.com/infobrasil-sistemas-01/info-api/commit/2c58d9b1c42c0a4fa1aa834b09d4e4360ae6857b))

## [1.20.11](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.10...v1.20.11) (2026-11-06)


### Features

* **production-order:** implement POST endpoint with atomic transaction and item enrichment ([ddc3a70](https://github.com/infobrasil-sistemas-01/info-api/commit/ddc3a7020acc1f88a8fb29e019bcec0811ed766f))


### Bug Fixes

* production order item ([14131fe](https://github.com/infobrasil-sistemas-01/info-api/commit/14131fec1d40c694de432b01e36b71ce797e1543))
* **production-order:** remove duplicate create method in service ([688c801](https://github.com/infobrasil-sistemas-01/info-api/commit/688c801108a98bbf8bdc986854f4823b7725dfda))

## [1.20.10](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.9...v1.20.10) (2026-11-06)


### Features

* **production-order:** implement GET endpoints, RBAC permissions and frontend integration for production orders ([7eaa309](https://github.com/infobrasil-sistemas-01/info-api/commit/7eaa3095749bdaebf4e39ff1556a08aef2c3e7c1))


### Bug Fixes

* **rbac:** fix postgresql permission migration script according to ddl schema ([d57d538](https://github.com/infobrasil-sistemas-01/info-api/commit/d57d538c30cfc7776717bcedc5973e9e63be050f))

## [1.20.9](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.8...v1.20.9) (2026-10-27)


### Features

* **docs:** add download button and endpoints for Postman collection in Swagger and Scalar ([c9a26e8](https://github.com/infobrasil-sistemas-01/info-api/commit/c9a26e880503d757fbe115523efd48436e1d8793))
* **postman:** implement build script to generate official Postman collection ([5c1c74f](https://github.com/infobrasil-sistemas-01/info-api/commit/5c1c74ff22982ce2690b697436bb5aa14f6c12fe))


### Bug Fixes

* **docs:** improve header responsiveness and prevent button cutoff on medium viewports ([05b4383](https://github.com/infobrasil-sistemas-01/info-api/commit/05b4383226901b42ab9c19c4753fed320ec2245a))

## [1.20.8](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.7...v1.20.8) (2026-10-26)


### Features

* add new fields on POST /clients and PATCH /clients ([c09fc78](https://github.com/infobrasil-sistemas-01/info-api/commit/c09fc786ace85957cc9e21f27348ab19619e358b))


### Bug Fixes

* connection security on firebird module ([50b4541](https://github.com/infobrasil-sistemas-01/info-api/commit/50b4541e7386200bf55c7e1a01e9f89442fa3bb0))

## [1.20.7](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.6...v1.20.7) (2026-10-23)


### Features

* return PRO_UNIDADE on GET /products endpoints family ([12cfc0b](https://github.com/infobrasil-sistemas-01/info-api/commit/12cfc0bcd9be972ab1d8b007cf1916974329cc1f))

## [1.20.6](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.5...v1.20.6) (2026-10-22)


### Features

* GET /orders/abc-curve ([b85cd47](https://github.com/infobrasil-sistemas-01/info-api/commit/b85cd47167319a2aec0b2fff74ec8cc72e015d79))
* return cpf_cnpj on GET /clients ([c726cab](https://github.com/infobrasil-sistemas-01/info-api/commit/c726cabd83b8ddfc5c9188a867368299d2c28cd6))

## [1.20.5](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.4...v1.20.5) (2026-10-15)


### Features

* **integration:** add pdf guide management in admin and redesign client announcement banner ([e20d90f](https://github.com/infobrasil-sistemas-01/info-api/commit/e20d90f8dd5da99031050b2e302864321b755702))

## [1.20.4](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.3...v1.20.4) (2026-10-15)


### Bug Fixes

* **orders:** restore CASE expression for modalidade description and remove unknown table TIPOSMODALIDADES ([01076e3](https://github.com/infobrasil-sistemas-01/info-api/commit/01076e3a96a5b6f2867b48497baab70f4dbfa09d))

## [1.20.3](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.2...v1.20.3) (2026-10-15)


### Bug Fixes

* add prisma migration for integration_guides and remove hardcoded guides fallback ([9ed306f](https://github.com/infobrasil-sistemas-01/info-api/commit/9ed306feab6ee90115ef293ea85a2c90fee6d9ce))

## [1.20.2](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.1...v1.20.2) (2026-10-15)


### Features

* add integration guide subtabs and pdf guides catalog with L2.11.1 guide ([f9d564f](https://github.com/infobrasil-sistemas-01/info-api/commit/f9d564f9b129a43951a265b5e97a446df2c29a32))

## [1.20.1](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.20.0...v1.20.1) (2026-10-15)


### Features

* enrichment to /order-items and /purchase-items ([eabf778](https://github.com/infobrasil-sistemas-01/info-api/commit/eabf77815abe324edb6562efab1f00914e339247))

## [1.20.0](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.19.4...v1.20.0) (2026-10-14)


### Features

* GET /purchases ([5ad9335](https://github.com/infobrasil-sistemas-01/info-api/commit/5ad93355af42798b80fd0e9735128c62ee8cf234))

## [1.19.4](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.19.3...v1.19.4) (2026-10-14)


### Features

* **order-items:** add X-Request-Count and pagination headers support ([2272877](https://github.com/infobrasil-sistemas-01/info-api/commit/2272877f087e5460df88ace70c0e36f9b7223e51))
* **products:** add CRE_CODIGO and CRE_NOME to product endpoints ([716d7b7](https://github.com/infobrasil-sistemas-01/info-api/commit/716d7b7848bbf8ee3a2b04075012bfed1f1b8af1))

## [1.19.3](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.19.2...v1.19.3) (2026-10-14)


### Features

* **cities:** implements GET /cities ([ac5448e](https://github.com/infobrasil-sistemas-01/info-api/commit/ac5448e8db7b3dc0d8e7993dfb0bc9908909acc7))
* **clients:** complements POST /clients ([fe74fbb](https://github.com/infobrasil-sistemas-01/info-api/commit/fe74fbbb66f0171e60a66f5b68c37fb198a567dc))
* **docs:** restaurar swagger nativo padrao de fabrica com header institucional e sem seletor de tema ([4665d36](https://github.com/infobrasil-sistemas-01/info-api/commit/4665d361bd7cad5892c2440bd9268cebaa39f657))
* **docs:** tema dark completo no Swagger UI e seletor de tema claro/escuro no header ([421b12b](https://github.com/infobrasil-sistemas-01/info-api/commit/421b12b8d5a3145383ecd448fb938ba1a4a108a1))
* **swagger:** implementar seletor paralelo no header integrado ao gatilho nativo do swagger ([b89f61d](https://github.com/infobrasil-sistemas-01/info-api/commit/b89f61d7d7762c6fbb0ff0a1a37a2446ba64d3fe))
* **swagger:** restaurar topbar nativa e implementar alternancia de tema via stylesheet dinamico ([45f690f](https://github.com/infobrasil-sistemas-01/info-api/commit/45f690f8f62ff5df9eef1f18cd4b00359d1d4721))


### Bug Fixes

* implementar tema claro completo para Swagger UI e sincronizacao ([5785117](https://github.com/infobrasil-sistemas-01/info-api/commit/578511768a27854428db5c9bfffd79777f2c086f))
* **swagger:** isolar tema escuro sob seletor dedicado e habilitar fallback nativo no tema claro ([98362e2](https://github.com/infobrasil-sistemas-01/info-api/commit/98362e26fdb61e50617967403bbf4e81a042ac2a))

## [1.19.2](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.19.1...v1.19.2) (2026-10-13)


### Features

* **employees:** return USU_CODIGO ([2c389ab](https://github.com/infobrasil-sistemas-01/info-api/commit/2c389abcf887228041e86e3f5e7a1eab5a9e001a))
* header on docs ([9b525f4](https://github.com/infobrasil-sistemas-01/info-api/commit/9b525f4450d2e6a1128b31d4cb50b65d8fe89ed1))
* **orders:** suportar priceTable dinamica com fallback 1 na insercao dos itens da venda ([c28bba2](https://github.com/infobrasil-sistemas-01/info-api/commit/c28bba23aa811e19d2ba3a84e3d924bf7e7fbf75))


### Bug Fixes

* **docs:** corrigir carregamento e interpolacao do header unificado no Swagger e Scalar ([79159f9](https://github.com/infobrasil-sistemas-01/info-api/commit/79159f906f5961dcfe40f3d7fbedb22123dc08e4))
* **docs:** substituir icone de cifrao por tag de release no seletor de versao ([babcabe](https://github.com/infobrasil-sistemas-01/info-api/commit/babcabe8a9329ef7e2fab59030b4057180a9c6c4))
* **orders:** employee_id validation ([efa0c6f](https://github.com/infobrasil-sistemas-01/info-api/commit/efa0c6f705e3d8a7367975fdd7a67f4fca54828d))

## [1.19.1](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.19.0...v1.19.1) (2026-10-13)


### Bug Fixes

* **orders:** POST orders ([615d1aa](https://github.com/infobrasil-sistemas-01/info-api/commit/615d1aa71ea1c1256999fcf2226a10b6baabc7ef))

## [1.19.0](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.17.1...v1.19.0) (2026-10-13)


### Features

* new homepage ([0ee9272](https://github.com/infobrasil-sistemas-01/info-api/commit/0ee92722286d433e8b410159cc71ffddfbb07e44))
* new homepage 2 ([22b3bb2](https://github.com/infobrasil-sistemas-01/info-api/commit/22b3bb25bb463153b06655c06bb944a7672f07c7))


### Bug Fixes

* **landing:** margins ([2874a86](https://github.com/infobrasil-sistemas-01/info-api/commit/2874a861b1ba09b11c609a1140aba51e750afc61))
* **order:** PostOrderDto due to change in API purpose ([757aa0e](https://github.com/infobrasil-sistemas-01/info-api/commit/757aa0ecb79a362a555110b2d7f82bd62c2eb83d))
* rotate password on client dash ([dde0b16](https://github.com/infobrasil-sistemas-01/info-api/commit/dde0b16857e67f6f97a0e3b17e1add44e4bbc098))

## [1.18.0](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.17.1...v1.18.0) (2026-10-13)


### Features

* new homepage ([0ee9272](https://github.com/infobrasil-sistemas-01/info-api/commit/0ee92722286d433e8b410159cc71ffddfbb07e44))
* new homepage 2 ([22b3bb2](https://github.com/infobrasil-sistemas-01/info-api/commit/22b3bb25bb463153b06655c06bb944a7672f07c7))


### Bug Fixes

* **landing:** margins ([2874a86](https://github.com/infobrasil-sistemas-01/info-api/commit/2874a861b1ba09b11c609a1140aba51e750afc61))
* **order:** PostOrderDto due to change in API purpose ([757aa0e](https://github.com/infobrasil-sistemas-01/info-api/commit/757aa0ecb79a362a555110b2d7f82bd62c2eb83d))
* rotate password on client dash ([dde0b16](https://github.com/infobrasil-sistemas-01/info-api/commit/dde0b16857e67f6f97a0e3b17e1add44e4bbc098))

## [1.17.1](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.17.0...v1.17.1) (2026-10-07)


### Features

* return more data on GET /products endpoints ([f7b44e5](https://github.com/infobrasil-sistemas-01/info-api/commit/f7b44e575a84809ed16dd625d2ddab7c40bafebf))

## [1.17.0](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.32...v1.17.0) (2026-10-07)


### Features

* limit validation on core endpoints ([c3a2a96](https://github.com/infobrasil-sistemas-01/info-api/commit/c3a2a9650de8acc377d3acc8b9e36dac0d6d5fb5))

## [1.16.32](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.31...v1.16.32) (2026-10-06)


### Bug Fixes

* add feature request endpoints to plan limit exceptions ([43c803e](https://github.com/infobrasil-sistemas-01/info-api/commit/43c803e9ae2175640309942cc5054b80279b525a))
* GET adjustement 500 errors] ([a4e2bda](https://github.com/infobrasil-sistemas-01/info-api/commit/a4e2bdab8f8ee8000e3bc3a6dce8903f5009ecfe))
* get adjustment by id ([6269a95](https://github.com/infobrasil-sistemas-01/info-api/commit/6269a95fa6036531f3970be6693090736a6a361e))

## [1.16.31](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.30...v1.16.31) (2026-10-06)


### Features

* chat on feature requests ([397fc8a](https://github.com/infobrasil-sistemas-01/info-api/commit/397fc8a01a2fd690cabd6d42b5af32564cacd5f3))


### Bug Fixes

* remove /feature-requests endpoinds by all-exception filter ([5f307e5](https://github.com/infobrasil-sistemas-01/info-api/commit/5f307e543fce3ee0a47a7f313d813d996cf9ef3f))

## [1.16.30](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.29...v1.16.30) (2026-10-06)


### Features

* changelog links ([1ce899d](https://github.com/infobrasil-sistemas-01/info-api/commit/1ce899d2980f81c0188e7a7faa617f65de305324))
* feature request ([aba77b5](https://github.com/infobrasil-sistemas-01/info-api/commit/aba77b5b8530b7818edf506ded205a653c420ce8))
* **orders:** return more data on GET endpoints ([111b2d4](https://github.com/infobrasil-sistemas-01/info-api/commit/111b2d42031d9d3b99a09161a53acddabfd65b97))
* urgent newsletter ([18e2704](https://github.com/infobrasil-sistemas-01/info-api/commit/18e2704bc308bc5748e85ce774e6bc47ea5d0e2a))


### Bug Fixes

* adjust human changelog style ([b2d67f0](https://github.com/infobrasil-sistemas-01/info-api/commit/b2d67f0129d37274111246a21394e3f712a30635))

## [1.16.29](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.28...v1.16.29) (2026-10-05)


### Features

* GET /adjustment && get /adjustment/:id ([44311bf](https://github.com/infobrasil-sistemas-01/info-api/commit/44311bf93b9ba67003904a77cdd77f57d2f27865))
* return SIT_DESCRICAO on orders ([d8ab58e](https://github.com/infobrasil-sistemas-01/info-api/commit/d8ab58e8831ea2c7b5fbeeb760ba173676c638cb))


### Bug Fixes

* return SIT_DESCRICAO on orders by id ([6c7719b](https://github.com/infobrasil-sistemas-01/info-api/commit/6c7719b161bf63dc1c5706ecc5e73c0baa1073cb))

## [1.16.28](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.27...v1.16.28) (2026-09-30)


### Features

* **client:** retornar rota e adicionar filtros por routeId e storeId no GET /clients ([5f33296](https://github.com/infobrasil-sistemas-01/info-api/commit/5f332964528fed04cdceda122af45918178f1e7f))
* GET /order/order-metrics ([ba93dec](https://github.com/infobrasil-sistemas-01/info-api/commit/ba93dec686788c4097e811ea75bfbc0a812cb32f))


### Bug Fixes

* add rot_codigo && rot_nome to GET /clients/:id ([73da637](https://github.com/infobrasil-sistemas-01/info-api/commit/73da637eb6f9daadbea01e09501a34965b33f002))
* remove valorent to order! ([ba4c979](https://github.com/infobrasil-sistemas-01/info-api/commit/ba4c979ffd07516c71a9683dea7be2b1cca3a81b))

## [1.16.27](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.26...v1.16.27) (2026-09-25)


### Features

* **order:** adicionar suporte a headers de paginacao e contagem opt-in ([d959ce3](https://github.com/infobrasil-sistemas-01/info-api/commit/d959ce33bd4c70d7531903ebeb0442ac4ce95866))

## [1.16.26](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.25...v1.16.26) (2026-09-25)


### Features

* **product:** adicionar suporte a headers de paginacao e contagem opt-in ([4a02e2b](https://github.com/infobrasil-sistemas-01/info-api/commit/4a02e2be77bde62d09cc50187235424f089201c0))

## [1.16.25](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.24...v1.16.25) (2026-09-25)


### Features

* add password 88 ([e9a1d14](https://github.com/infobrasil-sistemas-01/info-api/commit/e9a1d14f05fbe262c47953000270e09821ab5ebf))
* **pagination:** implementar suporte a headers de paginacao e contagem opt-in ([c700cfd](https://github.com/infobrasil-sistemas-01/info-api/commit/c700cfd29529dc2ff617d8569cb7af8befedea35))
* **product:** validate storeId by auth type (required for M2M, forbidden cross-store for H2M) ([8c3f617](https://github.com/infobrasil-sistemas-01/info-api/commit/8c3f6177bb6c9ac8eee6ffc21dd4ae31e767fc68))


### Bug Fixes

* turn storeId on GET /products optional, bypassing 1 by default OR operator store ([879e970](https://github.com/infobrasil-sistemas-01/info-api/commit/879e9706f6f960301379cc2f8124b679898471ce))

## [1.16.24](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.23...v1.16.24) (2026-09-23)


### Features

* **order:** return seller and operator name consistently in order list and details ([10ef511](https://github.com/infobrasil-sistemas-01/info-api/commit/10ef5117cd4b54395970a8ade3a93c479b3c3c85))
* **product:** return `EST_DTALTERACAO` && add filter by `EST_DTALTERACAO` on GET /api/v1/products ([59f3a37](https://github.com/infobrasil-sistemas-01/info-api/commit/59f3a37d8204879267e5c3e590741b6e6eb469e4))


### Bug Fixes

* e2e test ([f80ebee](https://github.com/infobrasil-sistemas-01/info-api/commit/f80ebeeba7aff0eeee48610dd32cd11e809dcf8e))
* post order guardrails ([67a1f64](https://github.com/infobrasil-sistemas-01/info-api/commit/67a1f64e168b50ab71e79c5fc00d7c43aabbe2b0))

## [1.16.23](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.22...v1.16.23) (2026-09-18)


### Features

* **auth:** implement dual-auth H2M strategy and store isolation ([29eaffb](https://github.com/infobrasil-sistemas-01/info-api/commit/29eaffb1393253b5ab36e3dcbba10e96596cb4a1))
* fixed ip option on form ([921c2d4](https://github.com/infobrasil-sistemas-01/info-api/commit/921c2d4d9fc7b69eccbdeefbf5ada9bb12a15e68))
* human changelogs ([673885f](https://github.com/infobrasil-sistemas-01/info-api/commit/673885f8fbe14134bdc90789055b74994c3205b5))
* return CLI_OBS on GET /call-centers ([8738715](https://github.com/infobrasil-sistemas-01/info-api/commit/87387155d49cf2f7b9b6b0f0920ab9d761a19c66))
* return CLI_OBS on GET /call-centers/:id ([02358b0](https://github.com/infobrasil-sistemas-01/info-api/commit/02358b0a4932b90e9c439c1a4ec363e2ccddfdf5))


### Bug Fixes

* add willfarrell/autoheal to resilience add to deploy.sh ([8cc8b50](https://github.com/infobrasil-sistemas-01/info-api/commit/8cc8b50debe7183510dce7cded1debe3fab7aada))
* cronjob fail to downtime api desabilitation' ([c46f2db](https://github.com/infobrasil-sistemas-01/info-api/commit/c46f2db79777101460707c25e542665f9b9f6d9c))
* delete logs periodic ([2d3b56c](https://github.com/infobrasil-sistemas-01/info-api/commit/2d3b56cc811a315469c2c7af7145ce86058a0521))
* **docker:** add public dns fallback (8.8.8.8 and 1.1.1.1) to api services ([741c3c3](https://github.com/infobrasil-sistemas-01/info-api/commit/741c3c3aa13d54693b8822a24d993066022054e6))

## [1.16.22](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.21...v1.16.22) (2026-09-07)


### Bug Fixes

* add willfarrell/autoheal to resilience' ([cc8e283](https://github.com/infobrasil-sistemas-01/info-api/commit/cc8e2838868bcd9e470331f453b2f5b38811ca92))

## [1.16.21](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.20...v1.16.21) (2026-09-04)

## [1.16.20](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.18...v1.16.20) (2026-09-04)


### Features

* **crypto:** add encrypt helper and cli script to encrypt database passwords ([c28e771](https://github.com/infobrasil-sistemas-01/info-api/commit/c28e77198493d5e53b3d6eea4fde1eabd8a39797))
* database url by cnpj' ([e417fb8](https://github.com/infobrasil-sistemas-01/info-api/commit/e417fb884a55ed8f552932e7614b8ea7ad3f3a38))
* **fiscal-entry:** implement fiscal entries module (ENTRADAS_APOIO) and RBAC support ([cb789fa](https://github.com/infobrasil-sistemas-01/info-api/commit/cb789fac838f60075641d60a0d9cc45c05999f2a))
* increase user invitation expiration to 24h and configure P130 ([f6c6a8f](https://github.com/infobrasil-sistemas-01/info-api/commit/f6c6a8ffb6e613cb86a53db00a15350084863d1f))


### Bug Fixes

* add docs to docker build' ([b1ddc57](https://github.com/infobrasil-sistemas-01/info-api/commit/b1ddc57513706af72b24d4b53b265e504b5180ac))
* create-integration-request dto' ([ffc9d7a](https://github.com/infobrasil-sistemas-01/info-api/commit/ffc9d7ad753f73a25363b94fa7e4c1cc281029d7))
* database url by cnpj' ([2dfcc6e](https://github.com/infobrasil-sistemas-01/info-api/commit/2dfcc6e9e99d43d27ef13b1e67af8784f090534f))
* **fiscal-entry:** import TenantConnectionModule and update swagger spec ([ba159cc](https://github.com/infobrasil-sistemas-01/info-api/commit/ba159ccbee2dac13fb5cf9cb3b9a6f78c2996365))

## [1.16.18](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.17...v1.16.18) (2026-08-31)


### Features

* **purchase:** implement purchases module and integration request/rbac support ([c891b59](https://github.com/infobrasil-sistemas-01/info-api/commit/c891b5916e150dc9e01e150230d30226f6ef1414))
* **scripts:** add permissions sync script and update prisma client documentation ([8a5672c](https://github.com/infobrasil-sistemas-01/info-api/commit/8a5672c7fe34b3ee51329888decdf5916ec93acc))


### Bug Fixes

* **call-center:** remove VARCHAR cast on BLOB fields to avoid string truncation ([f271438](https://github.com/infobrasil-sistemas-01/info-api/commit/f27143855ab72eecc7bbc4123259390c3f173225))
* **infra:** mitigate 504 timeouts with pool TTL, query timeout safety, and TCP keep-alive ([f3c1a86](https://github.com/infobrasil-sistemas-01/info-api/commit/f3c1a860edfa6228939c341a8b7378b8f9a307ad))
* **integration-request:** add aliases for purchases and cache busting for admin assets ([5d97078](https://github.com/infobrasil-sistemas-01/info-api/commit/5d97078c392874345f5c7d6bd20799349bdcc99a))

## [1.16.17](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.16...v1.16.17) (2026-08-12)


### Features

* price on plans ([6705bfd](https://github.com/infobrasil-sistemas-01/info-api/commit/6705bfd94186d5a9dedf7c1b7a3a692352d63062))
* price on plans - migration ([e217abf](https://github.com/infobrasil-sistemas-01/info-api/commit/e217abfeb8a9098bc79674c67a451d86db6cf1e6))
* reset request logs on upgrade plan ([cd99deb](https://github.com/infobrasil-sistemas-01/info-api/commit/cd99deba135f765ceb4ffe5f0f34ee4c971a8aa5))


### Bug Fixes

* call-centers BLOB ID error ([8d6ebc1](https://github.com/infobrasil-sistemas-01/info-api/commit/8d6ebc172f7588098b1264d8e2f0a15260bb4c11))
* fixed limit on pageSize ([3d6dba4](https://github.com/infobrasil-sistemas-01/info-api/commit/3d6dba43a9262927775c90dbfc3c52cad6a86b71))
* GET /call-centers ([e41f62a](https://github.com/infobrasil-sistemas-01/info-api/commit/e41f62a842f6bb44febd62ee02c7026e3e371218))
* GET /call-centers - USU_APELIDO ([b1de06e](https://github.com/infobrasil-sistemas-01/info-api/commit/b1de06e761eb029547b462c08e97b47cae348050))
* GET /call-centers 2 ([84fa2bb](https://github.com/infobrasil-sistemas-01/info-api/commit/84fa2bbcf073d8ac5f50d22de661cdb56e504439))
* plans on lp - 2 ([ec48633](https://github.com/infobrasil-sistemas-01/info-api/commit/ec4863389e11922dce94446328c924758a4a5e2d))
* plans price on lp ([85755a2](https://github.com/infobrasil-sistemas-01/info-api/commit/85755a271154bb00720a6b3563d75c9953f6175c))
* remove VEN_NUMERO to GET /call-centers ([1351c12](https://github.com/infobrasil-sistemas-01/info-api/commit/1351c12e9a118a657672de8346f9e9671597aec9))

## [1.16.16](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.15...v1.16.16) (2026-08-11)


### Features

* GET /call-centers ([0537d8e](https://github.com/infobrasil-sistemas-01/info-api/commit/0537d8e61d256585f91b5953b977938f54721378))
* more fields o GET /call-centers && order ([7e39889](https://github.com/infobrasil-sistemas-01/info-api/commit/7e398896676dff4df64a334d852be62cd4513d51))


### Bug Fixes

* return 400 to invalid :id ([844173e](https://github.com/infobrasil-sistemas-01/info-api/commit/844173ec113d8af9e35c170823a7a9216fe89bf4))

## [1.16.15](https://github.com/infobrasil-sistemas-01/info-api/compare/v1.16.13...v1.16.15) (2026-08-05)


### Bug Fixes

* POST /deliveries ([56bd3dc](https://github.com/infobrasil-sistemas-01/info-api/commit/56bd3dcd33b55f74ebe3b5725e45dde3730ed5be))

## [1.16.13](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.12...v1.16.13) (2026-07-29)


### Features

* 100% alert ([c1747d1](https://github.com/infobrasil-sistemas/info-vendas-api/commit/c1747d1cd40d70aee65a89b0798eeff7eb3d4ca7))
* **client:** add MUN_CODIGO and MUN_NOME municipality fields to client detail response ([229215b](https://github.com/infobrasil-sistemas/info-vendas-api/commit/229215baef209eeb55b60840ee2e7c108aabd835))
* new fields on GET /orders/:id for logistics integration ([eb79eae](https://github.com/infobrasil-sistemas/info-vendas-api/commit/eb79eaee049c6b2ffa96f524367a4c24cd6ee03a))
* **order:** adiciona campos de ambiente, operacao, entrega, encargos e valor pendente nos pedidos ([6c9f9a4](https://github.com/infobrasil-sistemas/info-vendas-api/commit/6c9f9a4185a61e9696fa772fd3d680622f4ec106))


### Bug Fixes

* 80 percent alert table ([e083cd4](https://github.com/infobrasil-sistemas/info-vendas-api/commit/e083cd452e67fc9cf2861914c45ee1f86d81198d))
* endpoint GET /deliveries ([da80d6a](https://github.com/infobrasil-sistemas/info-vendas-api/commit/da80d6aeeb13e85370d5d03dacbf61b2f85bf5ed))
* order by id ([0744f72](https://github.com/infobrasil-sistemas/info-vendas-api/commit/0744f72f02546a6700c7efd19d67e5b14e5e53b1))
* order by id 2 ([0d1a3f2](https://github.com/infobrasil-sistemas/info-vendas-api/commit/0d1a3f284f35896e7948723eb16587759fcaecbf))
* **order:** throw NotFoundException when order is not found in getOrderById ([7cf7e1c](https://github.com/infobrasil-sistemas/info-vendas-api/commit/7cf7e1ce17eb819ee4bdeca45535d462bfd60da7))

## [1.16.12](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.11...v1.16.12) (2026-07-15)


### Features

* endpoint GET /delivery/status ([b2f2b63](https://github.com/infobrasil-sistemas/info-vendas-api/commit/b2f2b63b4f657d76f3adc5125607c3db4f69e57b))
* filter delivery by orderId and status(TABELA_STATUS) ([8a89b58](https://github.com/infobrasil-sistemas/info-vendas-api/commit/8a89b5845f760142e1d39bd9a5c82c6c1b3240f2))
* minute usage by users on topusers row ([90a74d0](https://github.com/infobrasil-sistemas/info-vendas-api/commit/90a74d00948679c80d94822e5f5cf5592f3336c5))


### Bug Fixes

* endpoint cards ([ac49492](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ac49492c45ae9034210922fc42ad9e45dc836671))

## [1.16.11](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.10...v1.16.11) (2026-07-15)


### Features

* add alert emails logs on db ([764ac6a](https://github.com/infobrasil-sistemas/info-vendas-api/commit/764ac6a59e7e2d3a5ca33c6448c9f0f9f9103590))
* add Notificado column with email status to dashboard and dossier proactive alerts ([20a07af](https://github.com/infobrasil-sistemas/info-vendas-api/commit/20a07afe1c82d6708323e0c284e55373f3d8d963))
* add RPM metrics to client and general PDF dossiers ([bfc67fc](https://github.com/infobrasil-sistemas/info-vendas-api/commit/bfc67fc6306714da7f680cfd33ed7b4ba25f5896))
* localize Zod validation error messages to pt-BR systematically ([cc6bb8a](https://github.com/infobrasil-sistemas/info-vendas-api/commit/cc6bb8a9a9327e0414283e480ab87f783cc41ba0))
* remove 429 to quota count ([0a1220c](https://github.com/infobrasil-sistemas/info-vendas-api/commit/0a1220cc01883f234df8999958ad811fb1834877))
* rpm on dashboard ([07ef8f7](https://github.com/infobrasil-sistemas/info-vendas-api/commit/07ef8f79f5dd272852cc39d634e1f64e278b396a))
* translate zod errors ([55bed86](https://github.com/infobrasil-sistemas/info-vendas-api/commit/55bed8634554e538d4f5ed0ba26d668b1d7ea7bf))


### Bug Fixes

* adjust automatic alert conditions, add manual resend capability to frontend, and fix payment method spec ([d50a4e1](https://github.com/infobrasil-sistemas/info-vendas-api/commit/d50a4e1548c02e28c467c0a17817cbda871f5672))
* docker build prisma client copy paths ([0159dd4](https://github.com/infobrasil-sistemas/info-vendas-api/commit/0159dd402767267c66ecb5385d25d3beca9055fd))
* import path of PrismaClient at runtime ([9415130](https://github.com/infobrasil-sistemas/info-vendas-api/commit/9415130e6ce6a7e00a2d7c3f9ad5fa03716957f5))
* mock data on dashboard spec ([3735efd](https://github.com/infobrasil-sistemas/info-vendas-api/commit/3735efd3b5c736aba49ee04638034264a8645618))
* **plan:** count all requests within calendar month for usage stats and alerts ([17f4a04](https://github.com/infobrasil-sistemas/info-vendas-api/commit/17f4a0430f145f0797d72a5c1bd998a84f03acc4))
* revert PrismaClient import and map path in tsconfig ([a37d4b8](https://github.com/infobrasil-sistemas/info-vendas-api/commit/a37d4b86865cea0b837d47d47f1b5b1fc7e80f12))

## [1.16.10](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.9...v1.16.10) (2026-07-13)


### Features

* **dossie:** add date range to filename1 ([f2d8962](https://github.com/infobrasil-sistemas/info-vendas-api/commit/f2d89622903dd808eaf8bc473095d405387efb96))
* mail send of 80% usage ([3f0166b](https://github.com/infobrasil-sistemas/info-vendas-api/commit/3f0166b3e99830c9935d2bc754204d20d808ff86))
* **range:** add hour on data range ([02b5307](https://github.com/infobrasil-sistemas/info-vendas-api/commit/02b53077560d8aed8d458f664cd0a5c4472ffff8))


### Bug Fixes

* **dashboard:** icons ([7aaa3f4](https://github.com/infobrasil-sistemas/info-vendas-api/commit/7aaa3f4ae13694cf0c196a8b7a01fe6b10e30483))
* **dossie:** add date range to filename 2 ([298dfb4](https://github.com/infobrasil-sistemas/info-vendas-api/commit/298dfb46f62646d7c1dda50eba0dc8ebd7ff6ed9))
* **dossie:** add date range to filename1 ([1264d74](https://github.com/infobrasil-sistemas/info-vendas-api/commit/1264d74dc48ce636b388f9072b457e489c1518c3))
* **dossie:** timezone ([514303a](https://github.com/infobrasil-sistemas/info-vendas-api/commit/514303a0b59ebd1a9e5d9fa6c203255a660f6dea))
* header on scroll (admin && client dash) ([82b6e36](https://github.com/infobrasil-sistemas/info-vendas-api/commit/82b6e36d22d964e9ff07184801486d74c805801f))

## [1.16.9](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.8...v1.16.9) (2026-07-10)


### Features

* add extended session checkbox and silent token refresh for admin and client logins ([8de012e](https://github.com/infobrasil-sistemas/info-vendas-api/commit/8de012ef7a3975c89edfd5f18562f02bbbb3f7da))
* add pagination to HTTP logs and move section to third row ([3602fd8](https://github.com/infobrasil-sistemas/info-vendas-api/commit/3602fd8b2bc8c5172e99910ec5df12143345696a))
* dossie buttons style ([3b7b658](https://github.com/infobrasil-sistemas/info-vendas-api/commit/3b7b658dec2d842bd48594385831d4e6d12f7411))
* log 404/routing errors and ignore them in rate limiting via success flag ([41e1041](https://github.com/infobrasil-sistemas/info-vendas-api/commit/41e1041ec3c0a699bc51baa6b8ba4cac3403b09e))
* metrics dossie on admin dash ([5ad7d5e](https://github.com/infobrasil-sistemas/info-vendas-api/commit/5ad7d5e78e8caef3e008a44d9333c2b49b089284))
* metrics dossie on admin dash in front ([a546175](https://github.com/infobrasil-sistemas/info-vendas-api/commit/a546175c73ef19f76532688e29705f2a6036e919))
* more data on dossies ([b0e5f63](https://github.com/infobrasil-sistemas/info-vendas-api/commit/b0e5f63eb154965c443d1f8020ddf515710c1b72))
* more info o general dossie ([0540850](https://github.com/infobrasil-sistemas/info-vendas-api/commit/05408505484097d32a9f24f213746c4ae14c67aa))
* range on dossie by user ([08f288c](https://github.com/infobrasil-sistemas/info-vendas-api/commit/08f288c3568dee9182ce0bcc7414f38a6b10f834))
* sanitize all DTOs ([1ee1088](https://github.com/infobrasil-sistemas/info-vendas-api/commit/1ee10882828dae001980d77c41bb83f295bc3d47))


### Bug Fixes

* add try-catch with NestJS logger to downloadDossier controller endpoint ([986c78d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/986c78d6ed2a358ecebcb0ac640f8a30c662d67c))
* intermitent dossie generation 500 error ([2a23c56](https://github.com/infobrasil-sistemas/info-vendas-api/commit/2a23c5648ae8163151ffffce57090934ba0585f9))
* prisma ([210beea](https://github.com/infobrasil-sistemas/info-vendas-api/commit/210beeac21704031d504b0d6d15f7d72d4aa4347))
* remove --single-process and --no-zygote flags to prevent Puppeteer TargetCloseError ([d05f295](https://github.com/infobrasil-sistemas/info-vendas-api/commit/d05f29548076f381f96891e17b2f46128857ed13))
* safeguard against null avgLatency and p95Latency in topEndpoints table templates ([7390945](https://github.com/infobrasil-sistemas/info-vendas-api/commit/73909459296edad8f77c07354ffa509f566463ad))

## [1.16.8](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.7...v1.16.8) (2026-07-06)


### Features

* new cards on dashboard ([3b0fbe1](https://github.com/infobrasil-sistemas/info-vendas-api/commit/3b0fbe12649e1c3c52f5050e1f3998f8b360de4f))
* **validation:** enforce strict validation for query parameters ([59060cf](https://github.com/infobrasil-sistemas/info-vendas-api/commit/59060cfc91527ae6939be3b572f0f0d2e050a6da))

## [1.16.7](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.6...v1.16.7) (2026-07-06)


### Features

* admin dash granular graph ([af465ab](https://github.com/infobrasil-sistemas/info-vendas-api/commit/af465ab52a25839fdcc3e821d0dc252044325f22))
* admin usage dashboard ([3a730f1](https://github.com/infobrasil-sistemas/info-vendas-api/commit/3a730f17bc66a07491ad4e43a87c1fc65c34c068))
* POST /deliveries ([9fdc492](https://github.com/infobrasil-sistemas/info-vendas-api/commit/9fdc492e9585d7528cb9e6a04da3f659235e498b))


### Bug Fixes

* admin dash ([7665592](https://github.com/infobrasil-sistemas/info-vendas-api/commit/76655923b4785a0be9ce8c92f52117a8daa9bb06))
* no count dashboard requests on dashboard panel ([0b5ebdd](https://github.com/infobrasil-sistemas/info-vendas-api/commit/0b5ebddafcd8c820a578d5ef9b66333edf65c4f2))

## [1.16.6](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.5...v1.16.6) (2026-07-02)


### Features

* GET /stores ([b5ef903](https://github.com/infobrasil-sistemas/info-vendas-api/commit/b5ef9032d32731547b35649baba683a77f8b252f))


### Bug Fixes

* checkboxes ([d80dd95](https://github.com/infobrasil-sistemas/info-vendas-api/commit/d80dd954f650b9c39b5395782396da542645cd69))
* update node-firebird ([a3e90e0](https://github.com/infobrasil-sistemas/info-vendas-api/commit/a3e90e071c2a2b3982b1b04354ff88dee0ca565e))
* wirecrypt on firebird ([ebf67ee](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ebf67ee9e79c10fbe75afb0bd23340bb7522f704))
* wirecrypt on firebird - ENABLE ([1db11f4](https://github.com/infobrasil-sistemas/info-vendas-api/commit/1db11f4aad67cd3efe7c8a7f455df6fcc9ca0990))

## [1.16.5](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.4...v1.16.5) (2026-06-09)


### Features

* add user_id to POST /orders ([26d3704](https://github.com/infobrasil-sistemas/info-vendas-api/commit/26d3704511d55b4437145b0a92f3b528996aa92b))
* payment_plan_code on CreateOrderDTO ([ef6fd32](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ef6fd3250c20de4a399f324d14e91339fe202246))


### Bug Fixes

* order_id on CreateOrderDTO ([c9e0456](https://github.com/infobrasil-sistemas/info-vendas-api/commit/c9e04564c7bcd6c37598356558c2775a543359ce))

## [1.16.4](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.3...v1.16.4) (2026-06-09)


### Features

* add provider_id to POST /orders ([822edcb](https://github.com/infobrasil-sistemas/info-vendas-api/commit/822edcbc05cee2cc2051281b635db31c364aad9e))


### Bug Fixes

* loj_codigo && usu_codigo && fun_codigo by field on endpoint ([368aaea](https://github.com/infobrasil-sistemas/info-vendas-api/commit/368aaea38abec9169ce23d40e9a2e9835eb769c5))

## [1.16.3](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.2...v1.16.3) (2026-06-03)


### Features

* return sit_codigo on order ([844b1e8](https://github.com/infobrasil-sistemas/info-vendas-api/commit/844b1e84a03ab4d36aecb0ec134410e5b55df637))

## [1.16.2](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.1...v1.16.2) (2026-05-25)


### Features

* more options on POST order and disable POST receipt ([3f7d172](https://github.com/infobrasil-sistemas/info-vendas-api/commit/3f7d172769f0ec4bc451f6aa26c95b6777d6d64f))

## [1.16.1](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.16.0...v1.16.1) (2026-05-20)


### Features

* **announcement:** implement notifications drawer system with read/unread tabs ([8d8fa73](https://github.com/infobrasil-sistemas/info-vendas-api/commit/8d8fa7315f0541ce70173a908e253c16f9339487))


### Bug Fixes

* remove stores to form ([47195cf](https://github.com/infobrasil-sistemas/info-vendas-api/commit/47195cfe1688a8a44f5305d1ab790ddf371eb7b6))

## [1.16.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.15.1...v1.16.0) (2026-05-20)


### Features

* **group:** implement POST and PATCH /products/groups ([92a8104](https://github.com/infobrasil-sistemas/info-vendas-api/commit/92a810411aa50df289509f63966ae624ef3b048c))
* patch /products/brands && lint ([dfe9786](https://github.com/infobrasil-sistemas/info-vendas-api/commit/dfe978663ad58f504aa524fb0786d1b3623c7d73))
* post /products/brands ([975058a](https://github.com/infobrasil-sistemas/info-vendas-api/commit/975058a4848320e748351774dc8803b5727ebf4e))

## [1.15.1](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.15.0...v1.15.1) (2026-05-19)


### Features

* generate pdf docs script ([352a935](https://github.com/infobrasil-sistemas/info-vendas-api/commit/352a9352d1804b6c713473e7c896b36994782527))
* new query params on account receivable and employee modules ([d97998f](https://github.com/infobrasil-sistemas/info-vendas-api/commit/d97998fad09c6b201ef9b1fcc469cd735c628a09))


### Bug Fixes

* user login example ([b58c26d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/b58c26d6df1fe639f43f4daae7797632695df0c5))

## [1.15.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.14.0...v1.15.0) (2026-05-18)


### Features

* newsletter module ([c322040](https://github.com/infobrasil-sistemas/info-vendas-api/commit/c3220407a1cb16bc9edfb4219e9cab8317bd3c4a))


### Bug Fixes

* findOne user GET ([4e64c91](https://github.com/infobrasil-sistemas/info-vendas-api/commit/4e64c916e74a32e3a7c5cf69b6026a7912a28d5e))

## [1.14.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.13.0...v1.14.0) (2026-05-18)


### Features

* implements GET /delivery ([7e4c590](https://github.com/infobrasil-sistemas/info-vendas-api/commit/7e4c59096b1b53b3b28c2ee1bbb38e4d7839ab68))
* update frontend to supports delivery ([ecbab4c](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ecbab4cd501e019497eca8c76fdab8f8ca61b2e2))

## [1.13.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.12.1...v1.13.0) (2026-05-18)


### Features

* GET /employee-roles ([11d8b31](https://github.com/infobrasil-sistemas/info-vendas-api/commit/11d8b3176b23ec2783cd40acc25d7d86ec071e4a))

## [1.12.1](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.12.0...v1.12.1) (2026-05-18)


### Features

* return function of employees ([65fafa4](https://github.com/infobrasil-sistemas/info-vendas-api/commit/65fafa4fade0b998151579f4df35d01238c38cce))

## [1.12.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.11.0...v1.12.0) (2026-05-15)


### Features

* GET /account-payable ([6ff48b4](https://github.com/infobrasil-sistemas/info-vendas-api/commit/6ff48b422a1ca74b506f56030caf61fb23355654))

## [1.11.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.10.1...v1.11.0) (2026-05-15)


### Features

* GET /payment-plans ([d10c8bb](https://github.com/infobrasil-sistemas/info-vendas-api/commit/d10c8bb2fbcbc881a4977be213afc4fbf11373c4))

## [1.10.1](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.10.0...v1.10.1) (2026-05-15)


### Bug Fixes

* `clients`, `employees` and `suppliers` response dto ([ad5ba58](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ad5ba589cd26ac87fd7585bff367e182bf974512))
* file `.versionrc` ([d04c408](https://github.com/infobrasil-sistemas/info-vendas-api/commit/d04c4087100bf937d726f76bdd1fa9a3243d868a))

## [1.10.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.9.0...v1.10.0) (2026-05-15)


### Features

* filter orders by employee ([a3f0d97](https://github.com/infobrasil-sistemas/info-vendas-api/commit/a3f0d97fbb2848dd3d86900d9ecbf87aa499daec))
* GET /service-providers ([2bfd37c](https://github.com/infobrasil-sistemas/info-vendas-api/commit/2bfd37c1ef93a644f8ab5c71d2e73b45daf3e88a))


### Bug Fixes

* versioning scripts ([c5ef112](https://github.com/infobrasil-sistemas/info-vendas-api/commit/c5ef1128301fb265b3db0820e7567949967eb93d))

## [1.9.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.8.0...v1.9.0) (2026-05-15)


### Features

* GET /suppliers ([00b166c](https://github.com/infobrasil-sistemas/info-vendas-api/commit/00b166cada9b1cca32e50d80e7dde813a2935acc))

### [1.8.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.7.0...v1.8.0) (2026-05-15)


### Features

* GET /employees ([04e74cb](https://github.com/infobrasil-sistemas/info-vendas-api/commit/04e74cb1c96908c62a7c0cfcd02e21954313ab4c))
* supports 129 password ([26e1c1c](https://github.com/infobrasil-sistemas/info-vendas-api/commit/26e1c1ccd0850c28b99faf73de40529ce8e2fcc2))
* test connection ([6f4a71b](https://github.com/infobrasil-sistemas/info-vendas-api/commit/6f4a71b4a998fd5bb446224586965640eaca1d1c))


### Bug Fixes

* remove type `E` to /orders ([8b87c5a](https://github.com/infobrasil-sistemas/info-vendas-api/commit/8b87c5abe6b6ab49d462702abeb89eeff5f0d0da))
* test connection treatment ([3fec66b](https://github.com/infobrasil-sistemas/info-vendas-api/commit/3fec66b1b147f902d3e2d0b3d6c1d32a87915a8b))
* test connection treatment 2 ([a50b9d6](https://github.com/infobrasil-sistemas/info-vendas-api/commit/a50b9d63023fbd4a941ed331f3c8d47fa4d18716))

## [1.7.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.6.0...v1.7.0) (2026-05-14)


### Features

* GET /order-items ([dc12498](https://github.com/infobrasil-sistemas/info-vendas-api/commit/dc12498c16272d72cbbc5d54d2e6537059b5133a))


### Bug Fixes

* POST /user return JSON ([05be059](https://github.com/infobrasil-sistemas/info-vendas-api/commit/05be0596f2f08a10c86c8f31839d6cab2d65fe06))

## [1.6.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.5.3...v1.6.0) (2026-05-14)


### Bug Fixes

* status controller ([f28f354](https://github.com/infobrasil-sistemas/info-vendas-api/commit/f28f354cf90f6680929a8714d79468f0895515fc))
* status page template path for production ([a9ef81d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/a9ef81dfa63615f29fe163e203431d26febdd736))
* storeId on products ([18b7b1b](https://github.com/infobrasil-sistemas/info-vendas-api/commit/18b7b1b50052a5601b98c6ea52644893936cb051))
* zod validation ([ff09578](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ff09578d4b47f8d86ad5d2234611161d0460480b))


## [1.5.3](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.5.2...v1.5.3) (2026-05-14)


### Features

* clients options on request form ([623da51](https://github.com/infobrasil-sistemas/info-vendas-api/commit/623da515d142307960e19e08b2c81f0109920088))
* filter tablePrice on GET products ([5fac242](https://github.com/infobrasil-sistemas/info-vendas-api/commit/5fac2427b68d6e04d2a4c1d37add5faad2d61453))
* filters on GET orders ([781edbd](https://github.com/infobrasil-sistemas/info-vendas-api/commit/781edbd50dc8ab7a238882584fd35ddad5a69383))
* filters on GET orders ([0ab3628](https://github.com/infobrasil-sistemas/info-vendas-api/commit/0ab36289be207bb6d8ef1cd592e49c2da2734a58))
* implement background monitoring service and status dashboard template ([2da7b1e](https://github.com/infobrasil-sistemas/info-vendas-api/commit/2da7b1eec07b618dd9e27bcd3cf356db33d7632d))
* status page ([5d9f94d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/5d9f94db2330ee3189361cb4430942347a7db7af))
* tabs management and refresh data in admin panel ([d010c5f](https://github.com/infobrasil-sistemas/info-vendas-api/commit/d010c5fc251417417185e72fc3fa6069b9e9110a))


### Bug Fixes

* api latency 0ms bug ([ab29a24](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ab29a24ebccbb6c24a1c665f87659671d7a64ae7))
* prisma migrations ([b893091](https://github.com/infobrasil-sistemas/info-vendas-api/commit/b893091c508b331597c2138b307377b6085e7f92))
* resolve merge conflicts in order controller and swagger spec ([ec930ce](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ec930ced7cd2b8e376f7b3fb02bce4dddeacff32))
* status controller ([f28f354](https://github.com/infobrasil-sistemas/info-vendas-api/commit/f28f354cf90f6680929a8714d79468f0895515fc))
* status page template path for production ([a9ef81d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/a9ef81dfa63615f29fe163e203431d26febdd736))
* storeId on products ([18b7b1b](https://github.com/infobrasil-sistemas/info-vendas-api/commit/18b7b1b50052a5601b98c6ea52644893936cb051))
* zod validation ([ff09578](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ff09578d4b47f8d86ad5d2234611161d0460480b))

## [1.5.2](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.4.0...v1.5.2) (2026-05-13)


### Features

* clients options on request form ([623da51](https://github.com/infobrasil-sistemas/info-vendas-api/commit/623da515d142307960e19e08b2c81f0109920088))
* filters on GET orders ([781edbd](https://github.com/infobrasil-sistemas/info-vendas-api/commit/781edbd50dc8ab7a238882584fd35ddad5a69383))
* filters on GET orders ([0ab3628](https://github.com/infobrasil-sistemas/info-vendas-api/commit/0ab36289be207bb6d8ef1cd592e49c2da2734a58))
* implement background monitoring service and status dashboard template ([2da7b1e](https://github.com/infobrasil-sistemas/info-vendas-api/commit/2da7b1eec07b618dd9e27bcd3cf356db33d7632d))
* status page ([5d9f94d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/5d9f94db2330ee3189361cb4430942347a7db7af))


### Bug Fixes

* api latency 0ms bug ([ab29a24](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ab29a24ebccbb6c24a1c665f87659671d7a64ae7))
* prisma migrations ([b893091](https://github.com/infobrasil-sistemas/info-vendas-api/commit/b893091c508b331597c2138b307377b6085e7f92))
* resolve merge conflicts in order controller and swagger spec ([ec930ce](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ec930ced7cd2b8e376f7b3fb02bce4dddeacff32))
* status controller ([f28f354](https://github.com/infobrasil-sistemas/info-vendas-api/commit/f28f354cf90f6680929a8714d79468f0895515fc))
* status page template path for production ([a9ef81d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/a9ef81dfa63615f29fe163e203431d26febdd736))
* zod validation ([ff09578](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ff09578d4b47f8d86ad5d2234611161d0460480b))

## [1.5.1](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.4.0...v1.5.1) (2026-05-13)


### Features

* clients options on request form ([623da51](https://github.com/infobrasil-sistemas/info-vendas-api/commit/623da515d142307960e19e08b2c81f0109920088))
* status page ([5d9f94d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/5d9f94db2330ee3189361cb4430942347a7db7af))


### Bug Fixes

* prisma migrations ([b893091](https://github.com/infobrasil-sistemas/info-vendas-api/commit/b893091c508b331597c2138b307377b6085e7f92))
* status page template path for production ([a9ef81d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/a9ef81dfa63615f29fe163e203431d26febdd736))
* zod validation ([ff09578](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ff09578d4b47f8d86ad5d2234611161d0460480b))

## [1.5.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.4.0...v1.5.0) (2026-05-12)


### Features

* clients options on request form ([623da51](https://github.com/infobrasil-sistemas/info-vendas-api/commit/623da515d142307960e19e08b2c81f0109920088))
* status page ([5d9f94d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/5d9f94db2330ee3189361cb4430942347a7db7af))

## [1.4.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.2.6...v1.4.0) (2026-05-12)


### Features

* `Links Uteis` on client panel ([acf4332](https://github.com/infobrasil-sistemas/info-vendas-api/commit/acf4332348839841daf35a963ab64af614e23b14))
* add rotate password to client ([17b09be](https://github.com/infobrasil-sistemas/info-vendas-api/commit/17b09be30283f0dce36588f106f0ebccd34fb31f))
* add seed script for announcement permissions and assign to admin role ([5dfb265](https://github.com/infobrasil-sistemas/info-vendas-api/commit/5dfb26501f0ede87bda9811e282265ccd41149f6))
* docs versioning ([59e4700](https://github.com/infobrasil-sistemas/info-vendas-api/commit/59e4700e1f5477b5db479a55ab6634c8ce59b8cb))
* implement announcement system with persistence, tracking, and UI integration ([758f7cd](https://github.com/infobrasil-sistemas/info-vendas-api/commit/758f7cdba974464e64e534ff2f1d31fcfee24190))
* implement clients module ([ec85e36](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ec85e36d6c0ebf805c047b53544a843b4244463f))
* implement RBAC-protected announcement module and define system-wide permissions catalog ([09ab59e](https://github.com/infobrasil-sistemas/info-vendas-api/commit/09ab59e04bebedf11e0e718f481a763e4214fb1c))
* integration guide tab ([11fdcc6](https://github.com/infobrasil-sistemas/info-vendas-api/commit/11fdcc619c97215aa9b4be82490c52bb7ba14334))
* lp of integrations ([6e6f699](https://github.com/infobrasil-sistemas/info-vendas-api/commit/6e6f699cb86a62eae0c3f17a6213da8fb79d9202))
* tab `Links Uteis` && filter for `Solicitações` ([31a7cfb](https://github.com/infobrasil-sistemas/info-vendas-api/commit/31a7cfb140018ccf09836a009d32f1e74b1ef808))
* uptime monitor ([be93a00](https://github.com/infobrasil-sistemas/info-vendas-api/commit/be93a000702c4182f6fc87a595654392a2c65b7e))
* vpn guard on admin endpoints ([3d71064](https://github.com/infobrasil-sistemas/info-vendas-api/commit/3d7106469f2224752a8e4ef55399881457a9d777))
* welcome email after password generation ([c6b8bfc](https://github.com/infobrasil-sistemas/info-vendas-api/commit/c6b8bfcb9da314101cd772adf0478ddc4c791c70))


### Bug Fixes

* action btns on admin panel ([f9c4d0d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/f9c4d0d7003b5b4262d8e7b69bb7f03f21652eaa))
* alter invite duration ([0ded33e](https://github.com/infobrasil-sistemas/info-vendas-api/commit/0ded33e7c5f2617f36191707c1e7b462bf55ad9e))
* apply green-blue strategy to deploy ([82c8a65](https://github.com/infobrasil-sistemas/info-vendas-api/commit/82c8a656dbf5857944abe7076c8fa2e242984b3f))
* auto logout to clients in admin ([d05ed8b](https://github.com/infobrasil-sistemas/info-vendas-api/commit/d05ed8bb1b038a9ddd31c9656a93027b1d4e49c1))
* close buttons on modals ([77a97bf](https://github.com/infobrasil-sistemas/info-vendas-api/commit/77a97bf1a2dafe7f053c1bc74b22957b788675af))
* deploy.sh healthcheck ([77d5a5d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/77d5a5d7c4b19a79ec4642ba31d3342652b36c4c))
* favicon ([9a2071b](https://github.com/infobrasil-sistemas/info-vendas-api/commit/9a2071b7fd67fd64ec04d87418a9937d0eeb8297))
* favicon2 ([8e9ff32](https://github.com/infobrasil-sistemas/info-vendas-api/commit/8e9ff32b91c9ddde352858a7f75c79a4bb50a4e7))
* icon on client panel ([797c134](https://github.com/infobrasil-sistemas/info-vendas-api/commit/797c1344acdb2cb03b6b6b8e8c3495349a5285ef))
* images ([4d6aef7](https://github.com/infobrasil-sistemas/info-vendas-api/commit/4d6aef70d3d0e49bebfe30c61d7e8e4b8a1921f6))
* permissions block on creation role ([528c2bd](https://github.com/infobrasil-sistemas/info-vendas-api/commit/528c2bde644a7d7b12f342abd760bfeae9b41064))
* remove 404s blocklist ([6a93b49](https://github.com/infobrasil-sistemas/info-vendas-api/commit/6a93b496888c19fb7a9f32230ad776ab174139fc))
* remove announcement endpoints of Swagger ([4150f0e](https://github.com/infobrasil-sistemas/info-vendas-api/commit/4150f0ef3fd4fbd93195a06b0389b6c3eb2eabed))
* remove vpn guard && add docs ([9ec30c1](https://github.com/infobrasil-sistemas/info-vendas-api/commit/9ec30c1481b173447b7b5f521ad61df9097d8865))
* setup password ([4e85a08](https://github.com/infobrasil-sistemas/info-vendas-api/commit/4e85a087691ec1651750a3d84522c0493a1ffadd))
* status page url ([95e341a](https://github.com/infobrasil-sistemas/info-vendas-api/commit/95e341a08b689c002aa0f52efd3c6e30b9af1de8))
* statuspage url ([223420a](https://github.com/infobrasil-sistemas/info-vendas-api/commit/223420acc2227b23cda6d3e493065ee097bfc615))
* turn database seed script for announcement permissions and assign them to the Admin role to JS file ([e4c579d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/e4c579d19d581fa30f0c05013cf578b3323df5e2))
* unit tests ([b1a7220](https://github.com/infobrasil-sistemas/info-vendas-api/commit/b1a7220e28c5731158e37d3f7db5cd6b674caf99))

## [1.3.0](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.2.6...v1.3.0) (2026-05-07)


### Features

* add rotate password to client ([17b09be](https://github.com/infobrasil-sistemas/info-vendas-api/commit/17b09be30283f0dce36588f106f0ebccd34fb31f))
* vpn guard on admin endpoints ([3d71064](https://github.com/infobrasil-sistemas/info-vendas-api/commit/3d7106469f2224752a8e4ef55399881457a9d777))


### Bug Fixes

* action btns on admin panel ([f9c4d0d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/f9c4d0d7003b5b4262d8e7b69bb7f03f21652eaa))
* auto logout to clients in admin ([d05ed8b](https://github.com/infobrasil-sistemas/info-vendas-api/commit/d05ed8bb1b038a9ddd31c9656a93027b1d4e49c1))
* close buttons on modals ([77a97bf](https://github.com/infobrasil-sistemas/info-vendas-api/commit/77a97bf1a2dafe7f053c1bc74b22957b788675af))
* icon on client panel ([797c134](https://github.com/infobrasil-sistemas/info-vendas-api/commit/797c1344acdb2cb03b6b6b8e8c3495349a5285ef))
* permissions block on creation role ([528c2bd](https://github.com/infobrasil-sistemas/info-vendas-api/commit/528c2bde644a7d7b12f342abd760bfeae9b41064))
* remove vpn guard && add docs ([9ec30c1](https://github.com/infobrasil-sistemas/info-vendas-api/commit/9ec30c1481b173447b7b5f521ad61df9097d8865))
* setup password ([4e85a08](https://github.com/infobrasil-sistemas/info-vendas-api/commit/4e85a087691ec1651750a3d84522c0493a1ffadd))

## [1.2.6](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.2.4...v1.2.6) (2026-05-06)


### Features

* invite management ([0bbcf01](https://github.com/infobrasil-sistemas/info-vendas-api/commit/0bbcf01e9deb27b8784f1f5f0940d3787878c36f))
* rate limiting by user ([d87477d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/d87477d01931e724b87895e9e4ebc9581fb75128))


### Bug Fixes

* prisma seeding ([0ffc6f6](https://github.com/infobrasil-sistemas/info-vendas-api/commit/0ffc6f676db104b3af6cd0dda12d2c32a3103cec))
* product GET fields ([bbf7c9a](https://github.com/infobrasil-sistemas/info-vendas-api/commit/bbf7c9aca4eaec8a7f94b13f44ada8f70b1a07e3))

## [1.2.5](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.2.4...v1.2.5) (2026-05-06)


### Features

* invite management ([0bbcf01](https://github.com/infobrasil-sistemas/info-vendas-api/commit/0bbcf01e9deb27b8784f1f5f0940d3787878c36f))

## [1.2.4](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.2.3...v1.2.4) (2026-05-06)


### Features

* add responsible contact to request form ([ac7e741](https://github.com/infobrasil-sistemas/info-vendas-api/commit/ac7e7412f9f6a50744ab764e3c115b755e1af270))


### Bug Fixes

* nest warnings ([333b805](https://github.com/infobrasil-sistemas/info-vendas-api/commit/333b805ba198a4f8980163612ede16b8ba24ed52))

## [1.2.3](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.2.2...v1.2.3) (2026-05-05)


### Features

* client confirmation email by request ([e82e9a5](https://github.com/infobrasil-sistemas/info-vendas-api/commit/e82e9a54a241c6577d1a4b0d4b8fe1ad4413a4fd))
* rejection reason ([210830f](https://github.com/infobrasil-sistemas/info-vendas-api/commit/210830fe4821591e181996d9911daf5f910c5d9f))


### Bug Fixes

* `Solicitações` information on card ([befca0d](https://github.com/infobrasil-sistemas/info-vendas-api/commit/befca0d44192ac02695124169581cf2633a1cd09))
* admin panel ([00098a1](https://github.com/infobrasil-sistemas/info-vendas-api/commit/00098a1636d6f104f4a35a9ee3bbed8ff6201d86))

## [1.2.2](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.2.1...v1.2.2) (2026-05-05)


### Features

* users && roles && permission && dbCredentials monitoring ([070926c](https://github.com/infobrasil-sistemas/info-vendas-api/commit/070926c7e7750a92c9215c0196436865815df40f))


### Bug Fixes

* no show `Solicitações` tab without permission ([4cf7d82](https://github.com/infobrasil-sistemas/info-vendas-api/commit/4cf7d82a064cb1699b597cc550ac908cfed8a57c))

## [1.2.1](https://github.com/infobrasil-sistemas/info-vendas-api/compare/v1.2.0...v1.2.1) (2026-05-04)


### Features

* add support icon on Swagger ([7270c5f](https://github.com/infobrasil-sistemas/info-vendas-api/commit/7270c5ffcc9cc9f038a9f1647c08c8552933133f))
* mail send for client and support ([a67efaf](https://github.com/infobrasil-sistemas/info-vendas-api/commit/a67efafdebe0c79e05691931f649706ab1342cb5))
* mail send for client and support ([a12ca5c](https://github.com/infobrasil-sistemas/info-vendas-api/commit/a12ca5c3ca06e811bf5249422493ed43ff0423b2))


### Bug Fixes

* malformed sql queries ([9f2036b](https://github.com/infobrasil-sistemas/info-vendas-api/commit/9f2036b993bddbc27155a58c0200772e5569a7f9))

## [1.2.0](https://github.com/infobrasil-sistemas/InfoVendasApi/compare/v1.1.4...v1.2.0) (2026-05-04)


### Features

* client request form ([fd94c05](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/fd94c05f0b133ce346e167da093cb62de769178e))


### Bug Fixes

* client request form ([0d47a3e](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/0d47a3edb9771f159fc75fc2150a4a534567b7c6))

## [1.1.4](https://github.com/infobrasil-sistemas/InfoVendasApi/compare/v1.1.3...v1.1.4) (2026-05-04)


### Bug Fixes

* firebird connection pool ([0edb57e](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/0edb57e38828c9db7516a4a21ccc1df692636f16))

## [1.1.3](https://github.com/infobrasil-sistemas/InfoVendasApi/compare/v1.1.2...v1.1.3) (2026-04-27)


### Features

* block many 404 unauthenticated requests ([1382744](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/13827445ee159b3d31c6c9cbd4db5d0de7d102fe))
* implements `/health` endpoint ([fd3a7b0](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/fd3a7b02abce1aab72794d84482f2fe73f3d7838))


### Bug Fixes

* no send `4xx` errors for issues on sentry ([254272d](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/254272d63520bf00edcafe3667a0214fb97380ed))
* remove health endpoint to logs ([4bd8faa](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/4bd8faaf8a2cae8d4ba40f7cd22fb02bb5ef91fa))

## [1.1.2](https://github.com/infobrasil-sistemas/InfoVendasApi/compare/v1.1.1...v1.1.2) (2026-04-23)


### Features

* **account-receivable:** add two decimal places on `REC_NUMERO` field ([666dfd4](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/666dfd44300e9f31c0d79a18a4126b76ddbbe924))


### Bug Fixes

* `account-receivable.service.ts` ([e3c1a23](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/e3c1a2392bc25bc8261efdeb113c757d2e7a0c02))
* role returning on login endpoint ([f657d45](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/f657d452a780441477adc637da4962c40907f2c5))

## [1.1.1](https://github.com/infobrasil-sistemas/InfoVendasApi/compare/v1.0.0...v1.1.1) (2026-04-17)


### Features

* implements `GET /account-receivable` ([22f440c](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/22f440cb070fe247f5ea5c6fb514258667eaebcc))


### Bug Fixes

* `node-firebird` crash bug ([99b0692](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/99b06923a688a68675f3826d3861e6ae849cc4ce))
* test suites to use new `tenant-connection` ([31abc5d](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/31abc5d9cbd9d4076e66f73982cd00690753df51))

## [1.1.0](https://github.com/infobrasil-sistemas/InfoVendasApi/compare/v1.0.0...v1.1.0) (2026-04-16)


### Features

* implements `GET /account-receivable` ([22f440c](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/22f440cb070fe247f5ea5c6fb514258667eaebcc))

## [1.0.0](https://github.com/infobrasil-sistemas/InfoVendasApi/compare/v0.0.2...v1.0.0) (2026-04-10)

## 0.0.2 (2026-04-10)


### Features

* `GET /products/:id` && `GET /products/ean/:ean` ([79795da](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/79795da1afb76745cde965d87b5e825d48e4dd0f))
* add `minStock` query param on `GET /products` ([4fb33fa](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/4fb33fad18f785cc42ac18bd7917a7d27514ca20))
* add `search` to `GET /products` ([a70d797](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/a70d797da447e56b2926fb4f1eca6de06ab3da40))
* add `store_id` on user ([9dda722](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/9dda722ef99d63e8027f8567a316fa403ede1132))
* add permission guard ([b75f164](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/b75f1648c32055e00f6ed02d6e37d3ad005bcdac))
* add permission guard on existing controllers ([7c8b504](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/7c8b504c13128c95a311abbd6201bbe6d7b57ce6))
* add stock from products ([36e47cb](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/36e47cb917ce5c64ddf9def17aebdd8602c977bd))
* crypto bd passwords ([474c404](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/474c4048ee2fd18358ebb5a8ca97cb5905a81635))
* dynamic store_id by JWT ([b8ca9a7](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/b8ca9a73421d99f6ed9b966632600392bbcf5410))
* endpoint `post /auth/login` ([f63961b](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/f63961b2103a6e1f538abd692b44c8cdf9a051bf))
* endpoint `POST /orders` - without financial ([0a65444](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/0a654444fe395c84a6221d58046c39d4f2e30c2a))
* filter products by brand && group ([7986fac](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/7986fac14cb1b04ea3ca5806537fc581fb7b3019))
* generate receipt on `POST /orders` ([262ccbe](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/262ccbe3c37f001e20ad1146f22a966f2b78d1c4))
* implements `api/v1/products` ([0687a9a](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/0687a9aabf022861fbba64539565896dbb4c6a54))
* implements `GET /orders/:id` ([d74228c](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/d74228cc6bc004c5cc5860aa1d6a00e569b9054f))
* implements `GET /orders` ([48735df](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/48735df2f096b13cc57189ae2a5048fb3d4d2d32))
* implements `GET /payment-methods` ([6be540d](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/6be540d419237ae0762fc56223d80b556ea8d616))
* implements `GET /products/brands` ([1b7da72](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/1b7da72bb06372c0b5bf9ae454722fafb4168d3e))
* implements `GET /products/groups` ([59719cc](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/59719cc4d395c85bc00a2ff82146e5be5477df7b))
* implements `POST /orders/:id/receipt` ([ae3d921](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/ae3d921a2955be6c1a373b7c610663479a35ba05))
* implements `tenant connection module` ([29f7241](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/29f72416df8f96ca9a036a4175bfec5837be67b1))
* implements endpoint `auth/refresh` ([3263be7](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/3263be7e057a92610c00c9d5342e5ef1921e9875))
* improve `GET /products` by query params and specify columns ([9cd22fa](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/9cd22faa559546fa9f23bf28e8350d5940b8d29f))


### Bug Fixes

* add `storeId` on all functions ([e5c3147](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/e5c3147d4ec443f6287a862d630faf84ef2ab1b7))
* adjust `POST /orders` body dto ([763834d](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/763834dad00ac6f047167d9498694131eee3e5e3))
* adjust total value ([bee65dd](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/bee65dd9c82f9ef606c9d36e35d9c3773b7602ff))
* code to assert all unit tests ([4b8ab89](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/4b8ab89a365c3ac1bf1286755b3a4b17ab9d9e24))
* product group adjusts to assert tests ([481ce51](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/481ce51d72c1a6a8156d75803f4218a58f2fc7d4))
* product params ([955a2c9](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/955a2c996de9ee5ccadfe83f2fff64c8307700c3))
* swagger server definition ([1c62988](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/1c62988681e9e84702d95356e74b24f1269ba47d))
* verify user status on login ([87dd22d](https://github.com/infobrasil-sistemas/InfoVendasApi/commit/87dd22dae7f62d7af5d579983de7a50f106754dd))
