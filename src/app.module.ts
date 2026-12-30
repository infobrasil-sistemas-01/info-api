import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { AuthModule } from './modules/auth/auth.module';
import { ProductModule } from './modules/product/product.module';
import { OrderModule } from './modules/order/order.module';
import { PaymentMethodModule } from './modules/payment-method/payment-method.module';
import { StoreModule } from './modules/store/store.module';
import { ReceiptModule } from './modules/receipt/receipt.module';
import { AccountReceivableModule } from './modules/account-receivable/account-receivable.module';
import { HealthModule } from './modules/health/health.module';
import { IntegrationRequestModule } from './modules/integration-request/integration-request.module';
import { GlobalLoggerService } from './common/logger/logger.service';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { PaginationHeadersInterceptor } from './common/interceptors/pagination-headers.interceptor';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { IpBlocklistService } from './common/throttle/ip-blocklist.service';
import { IpBlocklistMiddleware } from './common/middleware/ip-blocklist.middleware';
import { EnvModule } from './config/env/env.module';
import { EmailModule } from './infra/email/email.module';
import { UserModule } from './modules/user/user.module';
import { RoleModule } from './modules/role/role.module';
import { PermissionModule } from './modules/permission/permission.module';
import { DbCredentialsModule } from './modules/db-credentials/db-credentials.module';
import { PlanModule } from './modules/plan/plan.module';
import { PlanLimitInterceptor } from './modules/plan/interceptors/plan-limit.interceptor';
import { AnnouncementModule } from './modules/announcement/announcement.module';
import { UptimeModule } from './modules/uptime/uptime.module';
import { ClientModule } from './modules/client/client.module';
import { CityModule } from './modules/city/city.module';
import { TaxClassificationModule } from './modules/tax-classification/tax-classification.module';
import { CostCenterModule } from './modules/cost-center/cost-center.module';
import { TaxStatusCodeModule } from './modules/tax-status-code/tax-status-code.module';
import { ScheduleModule } from '@nestjs/schedule';
import { StatusModule } from './modules/status/status.module';
import { EmployeeModule } from './modules/employee/employee.module';
import { SupplierModule } from './modules/supplier/supplier.module';
import { ServiceProviderModule } from './modules/service-provider/service-provider.module';
import { PaymentPlanModule } from './modules/payment-plan/payment-plan.module';
import { AccountPayableModule } from './modules/account-payable/account-payable.module';
import { EmployeeRoleModule } from './modules/employee-role/employee-role.module';
import { DeliveryModule } from './modules/delivery/delivery.module';
import { NewsletterModule } from './modules/newsletter/newsletter.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { CallCenterModule } from './modules/call-center/call-center.module';
import { PurchaseModule } from './modules/purchase/purchase.module';
import { FiscalEntryModule } from './modules/fiscal-entry/fiscal-entry.module';
import { ChangelogModule } from './modules/changelog/changelog.module';
import { AdjustmentModule } from './modules/adjustment/adjustment.module';
import { FeatureRequestModule } from './modules/feature-request/feature-request.module';
import { ProductionOrderModule } from './modules/production-order/production-order.module';
import { ProposalModule } from './modules/proposal/proposal.module';
import { WebhookModule } from './modules/webhook/webhook.module';

import { AppController } from './app.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    EnvModule,
    EmailModule,
    AuthModule,
    ProductModule,
    OrderModule,
    PaymentMethodModule,
    StoreModule,
    ReceiptModule,
    AccountReceivableModule,
    HealthModule,
    IntegrationRequestModule,
    UserModule,
    RoleModule,
    PermissionModule,
    DbCredentialsModule,
    PlanModule,
    AnnouncementModule,
    UptimeModule,
    ClientModule,
    CityModule,
    TaxClassificationModule,
    CostCenterModule,
    TaxStatusCodeModule,
    EmployeeModule,
    SupplierModule,
    ServiceProviderModule,
    PaymentPlanModule,
    AccountPayableModule,
    EmployeeRoleModule,
    DeliveryModule,
    NewsletterModule,
    CallCenterModule,
    PurchaseModule,
    FiscalEntryModule,
    AdjustmentModule,
    ScheduleModule.forRoot(),
    StatusModule,
    DashboardModule,
    ChangelogModule,
    FeatureRequestModule,
    ProductionOrderModule,
    ProposalModule,
    WebhookModule,
  ],
  controllers: [AppController],
  providers: [
    GlobalLoggerService,
    IpBlocklistService,
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: PlanLimitInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: PaginationHeadersInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    // consumer.apply(IpBlocklistMiddleware).forRoutes('*path');
  }
}
