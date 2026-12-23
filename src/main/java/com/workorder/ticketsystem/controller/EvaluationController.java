package com.workorder.ticketsystem.controller;


import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.workorder.ticketsystem.common.Result;
import com.workorder.ticketsystem.entity.Evaluation;
import com.workorder.ticketsystem.service.EvaluationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

//声明是一个控制类,接收前端发送出的请求
@RestController
//给这个控制器定一个公共路径前缀
@RequestMapping("/evaluation")
public class EvaluationController {

   @Autowired
   private EvaluationService evaluationService;

   //新增
    @PostMapping
    public Result save(@RequestBody Evaluation evaluation){
        return Result.success(evaluationService.save(evaluation));
    }

    //删除 逐条,根据id删除
    @DeleteMapping("/{id}")
    public Result delete(@PathVariable Integer id){
        return Result.success(evaluationService.removeById(id));
    }

    //修改
    @PutMapping
    public Result update(@RequestBody Evaluation evaluation){
        return Result.success(evaluationService.updateById(evaluation));
    }

    //查单个
    @GetMapping("/{id}")
    public Result getById(@PathVariable Integer id){
        return Result.success(evaluationService.getById(id));
    }

    //查全部
    @GetMapping
    public Result list(){
        return Result.success(evaluationService.list());
    }

    //分页查询
    @GetMapping("/page")
    public Result page(@RequestParam(defaultValue = "1") Integer pageNum,
                       @RequestParam(defaultValue = "10") Integer pageSize){
        return Result.success(evaluationService.page(new Page<>(pageNum,pageSize)));
    }


}
