FROM eclipse-temurin:21-jdk

WORKDIR /app

# Copy Spring Boot application
COPY target/*.jar app.jar

# Copy OpenTelemetry Java Agent
COPY telemetry/grafana-opentelemetry-java.jar /app/grafana-opentelemetry-java.jar

EXPOSE 8080

# Start Spring Boot with OpenTelemetry instrumentation
ENTRYPOINT ["java", "-javaagent:/app/grafana-opentelemetry-java.jar", "-jar", "/app/app.jar"]
