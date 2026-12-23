package com.workorder.ticketsystem.controller;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.workorder.ticketsystem.common.Result;
import com.workorder.ticketsystem.entity.Comment;
import com.workorder.ticketsystem.service.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/comment")
public class CommentController {

    //自动装配,Spring启动时会自动去容器找对象new进本代码
    @Autowired
    private CommentService commentService;

    //新增
    @PostMapping
    public Result save(@RequestBody Comment comment){
        return Result.success(commentService.save(comment));
    }

    //删除
    @DeleteMapping("/{id}")
    public Result delete(@PathVariable Integer id){  //从URl路径取id
        return Result.success(commentService.removeById(id)); //调用mpps的方法
    }

    //修改
    @PutMapping
    public Result update(@RequestBody Comment comment){  //把请求体JSON转成comment对象
        return Result.success(commentService.updateById(comment)); //依旧调用mpps方法
    }

    //查询单个
    @GetMapping("/{id}")
    public Result getById(@PathVariable Integer id){
        Comment comment = commentService.getById(id);
        return Result.success(comment);
    }

    //查询全部
    @GetMapping
    public Result list(){
        return Result.success(commentService.list());
    }

    //分页查询
    @GetMapping("/page")
    public Result page(@RequestParam(defaultValue = "1") Integer pageNum,
                       @RequestParam(defaultValue = "10") Integer pageSize){
        Page<Comment> page = new Page<>(pageNum,pageSize);
        return Result.success(commentService.page(page));
    }

}
