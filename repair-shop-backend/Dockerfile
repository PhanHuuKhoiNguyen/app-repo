FROM eclipse-temurin:17-jre-jammy

WORKDIR /app

ENV TZ=Asia/Ho_Chi_Minh \
    JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75.0 -Djava.awt.headless=true -Duser.timezone=Asia/Ho_Chi_Minh"

COPY --chown=10001:10001 app.jar /app/app.jar

USER 10001:10001

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
