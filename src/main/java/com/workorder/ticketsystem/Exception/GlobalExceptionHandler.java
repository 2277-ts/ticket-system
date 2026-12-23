package com.workorder.ticketsystem.Exception;

import com.workorder.ticketsystem.common.Result;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

//全局异常处理器
@RestControllerAdvice //拦截所有Controller的异常,@ResponseBody(返回值自动转换JSON)
public class GlobalExceptionHandler {

    //拦截业务异常
    @ExceptionHandler(BusinessException.class)
    public Result handleBusiness(BusinessException e){
        return Result.error(e.getMessage());
    }

    //拦截参数校验异常
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public Result handleValidException(MethodArgumentNotValidException e){
        return Result.error(e.getBindingResult().getFieldError().getDefaultMessage());
    }

    //拦截所有其他异常
    @ExceptionHandler(Exception.class)
    public Result handleException(Exception e){
        e.printStackTrace(); //后台打印,方便排查
        return Result.error("系统异常,请联系管理员");
    }
}
