package com.workorder.ticketsystem.controller;


import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.workorder.ticketsystem.common.Result;
import com.workorder.ticketsystem.entity.Ticket;
import com.workorder.ticketsystem.service.TicketService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/ticket")
public class TicketController {
    @Autowired
    private TicketService ticketService;

    //新增
    @PostMapping
    public Result save(@RequestBody Ticket ticket){
        return Result.success(ticketService.save(ticket));}


    //删除
    @DeleteMapping("/{id}")
    public Result delete(@PathVariable Integer id){  //从URl路径取id
        return Result.success(ticketService.removeById(id)); //调用mpps的方法

    }

    //修改
    @PutMapping
    public Result update(@RequestBody Ticket ticket){
        return Result.success(ticketService.updateById(ticket));
    }

    //查单个
    @GetMapping("/{id}")
    public Result getById(@PathVariable Integer id){
        return Result.success(ticketService.getById(id));
    }

    //查全部  罗列,不需要条件,无脑列
    @GetMapping
    public Result list(){
        return Result.success(ticketService.list());
    }

    //查分页
    //接收前端通过URL传来的参数
    @GetMapping("/page")
    public Result page(@RequestParam(defaultValue = "1") Integer pageNum,
                       @RequestParam(defaultValue = "10") Integer pageSize){
        return Result.success(ticketService.page(new Page<>(pageNum,pageSize)));
    }
}
