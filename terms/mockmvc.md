---
term: MockMvc
---
`MockMvc` sends simulated HTTP requests straight into Spring MVC's dispatch machinery — no real servlet container, no real network socket — while still exercising the full request-handling pipeline: routing, argument binding, validation, and serialization. Paired with [`@WebMvcTest`](#test-slice), it's the standard way to test a controller's HTTP contract in isolation, fast, without paying for a running server.

```java
@WebMvcTest(OrderController.class)
class OrderControllerTest {
    @Autowired MockMvc mockMvc;

    @Test
    void returns404ForMissingOrder() throws Exception {
        mockMvc.perform(get("/orders/999"))
               .andExpect(status().isNotFound());
    }
}
```
