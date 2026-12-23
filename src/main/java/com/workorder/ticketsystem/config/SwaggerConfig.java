package com.workorder.ticketsystem.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration //告诉spring这是一个配置类,启动时需要加载它
public class SwaggerConfig {
    @Bean //告诉spring下面这个方法返回的对象,请帮我管理起来(注册到容器里面)
    public OpenAPI customOpenAPI(){
        //写文档详细信息
        return new OpenAPI()
                .info(new Info() //创建一个新文档对象
                        .title("小型工单管理系统api文档")
                        .version("1.0")
                        .description("后端接口详细说明"));
    }
}
