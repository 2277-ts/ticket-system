package com.workorder.ticketsystem.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.workorder.ticketsystem.entity.Comment;
import com.workorder.ticketsystem.mapper.CommentMapper;
import com.workorder.ticketsystem.service.CommentService;
import org.springframework.stereotype.Service;

@Service
//第一个参数是对应的mapper接口,第二个是泛型,对应的实体类
public class CommentServiceImpl extends ServiceImpl<CommentMapper, Comment>
implements CommentService {
}
