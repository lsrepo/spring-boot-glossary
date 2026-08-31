---
term: Test slice (@WebMvcTest, @DataJpaTest)
sort: test slice
---
A test slice loads only the [beans](#bean) relevant to one layer — `@WebMvcTest` boots just the web layer with mocked services, `@DataJpaTest` boots just the JPA layer against an in-memory database — instead of the full `@SpringBootTest` [container](#application-context). The trade-off mirrors the test pyramid: slice tests run in a fraction of the time of a full context load and pinpoint failures to one layer, at the cost of not proving the layers actually work together, which is what a smaller number of full `@SpringBootTest` integration tests are for.

```java
@WebMvcTest(OrderController.class)
class OrderControllerTest {

    @Autowired MockMvc mockMvc;
    @MockBean OrderService orderService; // web layer only — no real database
}
```
