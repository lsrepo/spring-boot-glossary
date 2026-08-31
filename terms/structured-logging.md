---
term: Structured logging
---
Structured logging emits each log line as a machine-parseable record — JSON, typically — with fields like timestamp, level, and message as distinct keys, instead of one free-form text string a log aggregator has to parse with regular expressions. Spring Boot 3.4+ supports this natively via a `logging.structured.format` property, producing Elastic Common Schema or Logstash-compatible JSON without any extra logging library configuration, which is what makes searching and filtering logs in a tool like Elasticsearch or Datadog fast and reliable instead of best-effort.

```yaml
logging:
  structured:
    format:
      console: ecs # emits each log line as one structured JSON object instead of free text
```
