package com.workorder.ticketsystem.controller;

//controller层的作用是用于接收请求,调用service层,返回结果
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.workorder.ticketsystem.common.Result;
import com.workorder.ticketsystem.entity.Department;
import com.workorder.ticketsystem.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/department")
public class DepartmentController {
    @Autowired
    private DepartmentService departmentService;

    //新增
    @PostMapping
    public Result save(@RequestBody Department department){
        return Result.success(departmentService.save(department));}

    //删除
    @DeleteMapping("/{id}")
    public Result delete(@PathVariable Integer id){  //从URl路径取id
        return Result.success(departmentService.removeById(id)); //调用mpps的方法

    }

    //修改
    @PutMapping
    public Result update(@RequestBody Department department){
        return Result.success(departmentService.updateById(department));
    }


    //查单个
    @GetMapping("/{id}")
    public Result getById(@PathVariable Integer id){
        return Result.success(departmentService.getById(id));
    }


    //查全部  罗列,不需要条件,无脑列
    @GetMapping
    public Result list(){
        return Result.success(departmentService.list());
    }

    //查分页
    //接收前端通过URL传来的参数
    @GetMapping("/page")
    public Result page(@RequestParam(defaultValue = "1") Integer pageNum,
                       @RequestParam(defaultValue = "10") Integer pageSize){
        return Result.success(departmentService.page(new Page<>(pageNum,pageSize)));
    }




}
