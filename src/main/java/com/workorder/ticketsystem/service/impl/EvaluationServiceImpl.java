package com.workorder.ticketsystem.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.workorder.ticketsystem.entity.Evaluation;
import com.workorder.ticketsystem.mapper.EvaluationMapper;
import com.workorder.ticketsystem.service.EvaluationService;
import org.springframework.stereotype.Service;

@Service
public class EvaluationServiceImpl extends ServiceImpl<EvaluationMapper, Evaluation>
implements EvaluationService {
}
