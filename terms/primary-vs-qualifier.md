---
term: "@Primary vs. @Qualifier"
sort: primary vs qualifier
---
When two or more [beans](#bean) match the type Spring needs to inject and it can't pick one, startup fails with `NoUniqueBeanDefinitionException`. `@Primary` on one candidate bean makes it the default whenever a type match is ambiguous; `@Qualifier` instead lets the injection point name exactly which bean it wants, overriding `@Primary` when both are present. `@Primary` is a one-time global choice made where the bean is declared, while `@Qualifier` is a per-injection-point choice made where the bean is used.

```java
@Bean
@Primary
PaymentGateway defaultGateway() { return new StripeGateway(); }

@Bean
PaymentGateway backupGateway() { return new PaypalGateway(); }

@Service
class CheckoutService {
    CheckoutService(@Qualifier("backupGateway") PaymentGateway gateway) { /* picks PayPal explicitly */ }
}
```
