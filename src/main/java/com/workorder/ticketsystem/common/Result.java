package com.workorder.ticketsystem.common;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Result {
    private int code;
    private String message;
    private Object data;


    /*//构造方法私有化,强制使用静态方法创建对象
    private Result(int code ,String message, Object data){
        this.code = code; //状态码
        this.message = message;  //提示信息
        this.data = data;   //实际返回的数据
    }*/ //lombok可以生成,不用谢

    //状态码,成功1,失败0

    //返回成功
    public static Result success(Object data){   //需要成功的返回数据的接口用
        return new Result(1,"操作成功",data);
    }

    public static Result success(){
        return new Result(1,"操作成功",null);
    }


    //返回失败
    public static Result error(String message){  //只有错误提示
        return new Result(0,message,null);
    }

    public static Result error(int code,String message){  //错误码+错误提示
        return new Result(code,message,null);
    }


  /*  public int getCode(){return code;}

    public String getMessage() {return message;}

    public Object getData() {return data;}

    public void setCode(int code) {this.code = code;}

    public void setMessage(String message) {this.message = message;}

    public void setData(Object data) {this.data = data;}*///data可以生成
}
