---
term: Aspect-oriented programming (AOP)
sort: aspect oriented programming
---
AOP factors cross-cutting behavior — logging, security checks, transactions — out of the classes it applies to and into a separate module called an **aspect**. An aspect is built from **advice** (the code to run) attached to a **pointcut** (an expression selecting which method calls to run it at), and each matched method call is a **join point**. Spring implements AOP by generating a runtime [proxy](#proxy) around the target bean, which is also why annotations like `@Transactional` and `@Cacheable` are really just built-in aspects rather than special language features.

```java
@Aspect
@Component
class LoggingAspect {

    @Before("execution(* com.example.service.*.*(..))") // the pointcut
    void logMethodCall(JoinPoint joinPoint) {            // the advice
        System.out.println("Calling: " + joinPoint.getSignature());
    }
}
```
