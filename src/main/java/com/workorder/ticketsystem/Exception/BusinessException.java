package com.workorder.ticketsystem.Exception;

//自定义业务异常,这样就不用 try-catch 或 throws 强制处理
//专用来表示业务上的错误,比如"工单不存在",状态不合法
public class BusinessException extends RuntimeException{

    // 构造方法：接收一个错误信息
    // 调用父类 RuntimeException 的构造方法，把 msg 传进去
    // 使用时：throw new BusinessException("工单不存在")
    public BusinessException(String message){
        super(message);
    }
}
