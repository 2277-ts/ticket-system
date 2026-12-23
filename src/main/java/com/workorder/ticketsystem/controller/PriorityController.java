package com.workorder.ticketsystem.controller;


import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.workorder.ticketsystem.common.Result;
import com.workorder.ticketsystem.entity.Priority;
import com.workorder.ticketsystem.service.PriorityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/priority")
public class PriorityController {

    //自动装配
    @Autowired
    private PriorityService priorityService;

    //新增
    @PostMapping
    public Result save(@RequestBody Priority priority){
        return Result.success(priorityService.save(priority));
    }

    //删除
    @DeleteMapping("/{id}")
    public Result delete(@PathVariable Integer id){
        return Result.success(priorityService.removeById(id));
    }


    //修改
    @PutMapping
    public Result update(@RequestBody Priority priority){
        return Result.success(priorityService.updateById(priority));
    }


    //查单个id
    @GetMapping("/{id}")
    public Result getById(@PathVariable Integer id){
        return Result.success(priorityService.getById(id));
    }

    //查全部id
    @GetMapping
    public Result list(){
        return Result.success(priorityService.list());
    }

    //查分页
    @GetMapping("/page")
    public Result page(@RequestParam(defaultValue = "1") Integer pageNum,
                       @RequestParam(defaultValue = "10") Integer pageSize){
        return Result.success(priorityService.page(new Page<>(pageNum,pageSize)));
    }


}
