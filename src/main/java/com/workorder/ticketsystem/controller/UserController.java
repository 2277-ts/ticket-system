package com.workorder.ticketsystem.controller;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.workorder.ticketsystem.common.Result;
import com.workorder.ticketsystem.entity.User;
import com.workorder.ticketsystem.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user")
public class UserController {
    @Autowired
    private UserService userService;

    //新增
    @PostMapping
    public Result save(@RequestBody User user){
        return Result.success(userService.save(user));}


    //删除
    @DeleteMapping("/{id}")
    public Result delete(@PathVariable Integer id){  //从URl路径取id
        return Result.success(userService.removeById(id)); //调用mpps的方法

    }

    //修改
    @PutMapping
    public Result update(@RequestBody User user){
        return Result.success(userService.updateById(user));
    }

    //查单个
    @GetMapping("/{id}")
    public Result getById(@PathVariable Integer id){
        return Result.success(userService.getById(id));
    }

    //查全部  罗列,不需要条件,无脑列
    @GetMapping
    public Result list(){
        return Result.success(userService.list());
    }

    //查分页
    //接收前端通过URL传来的参数
    @GetMapping("/page")
    public Result page(@RequestParam(defaultValue = "1") Integer pageNum,
                       @RequestParam(defaultValue = "10") Integer pageSize){
        return Result.success(userService.page(new Page<>(pageNum,pageSize)));
    }

    //用户注册
    @PostMapping("/register")
    public Result register(@RequestBody User user){
        return Result.success(userService.register(user));
    }


    //用户登入
    @PostMapping("/login")
    public Result login(@RequestBody User user){
        return Result.success(userService.login(user.getUsername(),user.getPassword()));
    }


    //修改密码
    @PutMapping("/password")
    public Result updatePassword(@RequestBody User user){
        return Result.success(userService.updatePassword(user.getUsername(),user.getOldPassword(),user.getNewPassword()));
    }

    //找回密码
    // 注意：原来是 GET，但 GET 不应该修改数据（而且 axios 对 GET 带 body 支持不稳定）
    // 改成 POST，语义更正确
    @PostMapping("/forget")
    public Result forgetPassword(@RequestBody User user){
        return Result.success(userService.forgetPassword(user.getUsername(),user.getNewPassword()));
    }

    //按用户名查询
    @GetMapping("/username/{username}")
    public Result getByUsername(@PathVariable String username){
        return Result.success(userService.getByUsername(username));
    }
}
