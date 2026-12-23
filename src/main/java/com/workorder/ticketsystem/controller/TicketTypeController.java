package com.workorder.ticketsystem.controller;


import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.workorder.ticketsystem.common.Result;
import com.workorder.ticketsystem.entity.TicketType;
import com.workorder.ticketsystem.service.TicketTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/ticketType")
public class TicketTypeController {
    @Autowired
    private TicketTypeService ticketTypeService;


    //新增
    @PostMapping
    public Result save(@RequestBody TicketType ticketType) {
        return Result.success(ticketTypeService.save(ticketType));
    }


    //删除
    @DeleteMapping("/{id}")
    public Result delete(@PathVariable Integer id) {  //从URl路径取id
        return Result.success(ticketTypeService.removeById(id)); //调用mpps的方法

    }

    //修改
    @PutMapping
    public Result update(@RequestBody TicketType ticketType) {
        return Result.success(ticketTypeService.updateById(ticketType));
    }

    //查单个
    @GetMapping("/{id}")
    public Result getById(@PathVariable Integer id) {
        return Result.success(ticketTypeService.getById(id));
    }

    //查全部  罗列,不需要条件,无脑列
    @GetMapping
    public Result list() {
        return Result.success(ticketTypeService.list());
    }

    //查分页
    //接收前端通过URL传来的参数
    @GetMapping("/page")
    public Result page(@RequestParam(defaultValue = "1") Integer pageNum,
                       @RequestParam(defaultValue = "10") Integer pageSize) {
        return Result.success(ticketTypeService.page(new Page<>(pageNum, pageSize)));
    }
}

