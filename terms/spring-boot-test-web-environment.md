---
term: "@SpringBootTest web environment modes"
sort: springboottest web environment
---
`@SpringBootTest` loads the full [container](#application-context) for a true end-to-end test, and its `webEnvironment` attribute decides how much of the web stack comes with it: `MOCK` (the default) simulates the servlet environment without binding a real port, `RANDOM_PORT`/`DEFINED_PORT` start an actual [embedded server](#embedded-server) you can hit with a real HTTP client, and `NONE` skips the web environment entirely for a non-web application context. `RANDOM_PORT` is the standard choice for true integration tests that need to exercise the real HTTP stack — filters, serialization, error handling — end to end.

```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class OrderApiIntegrationTest {
    @Autowired TestRestTemplate restTemplate; // hits a real, running embedded server
}
```
