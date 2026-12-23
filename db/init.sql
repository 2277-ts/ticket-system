-- MySQL dump 10.13  Distrib 8.4.8, for Win64 (x86_64)
--
-- Host: localhost    Database: xgdb_db
-- ------------------------------------------------------
-- Server version	8.4.8

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `comment`
--

DROP TABLE IF EXISTS `comment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `comment` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '评论id,主键',
  `ticket_id` bigint NOT NULL COMMENT '关联的工单id',
  `user_id` bigint NOT NULL COMMENT '评论人的id',
  `content` text NOT NULL COMMENT '评论内容',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间,自动更新',
  `is_deleted` tinyint DEFAULT '0' COMMENT '0=未删除,1=已删除0',
  PRIMARY KEY (`id`),
  KEY `idx_ticket` (`ticket_id`),
  KEY `idx_user` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='评论表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `comment`
--

LOCK TABLES `comment` WRITE;
/*!40000 ALTER TABLE `comment` DISABLE KEYS */;
INSERT INTO `comment` VALUES (1,1,2,'重启了两次还是蓝屏，麻烦尽快处理。','2026-08-29 01:05:48','2026-08-29 01:05:48',0),(2,1,1,'收到，正在安排工程师，请提供蓝屏错误代码。','2026-08-29 01:05:49','2026-08-29 01:05:49',0),(3,2,3,'今天又出现两次超时，比较影响办公。','2026-08-29 01:05:49','2026-08-29 01:05:49',0),(4,7,1,'22','2026-08-29 02:07:24','2026-08-29 02:07:24',0);
/*!40000 ALTER TABLE `comment` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `department`
--

DROP TABLE IF EXISTS `department`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `department` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '部门id,主键',
  `name` varchar(50) NOT NULL COMMENT '部门名称',
  `parent_id` bigint DEFAULT '0' COMMENT '上级部门ID,0表示顶级部门',
  `leader_id` bigint DEFAULT NULL COMMENT '部门领导的用户id',
  `sort_id` int DEFAULT '0' COMMENT '排序号,前端下拉框展示顺序',
  `status` tinyint DEFAULT '1' COMMENT '1 = 启用,0 = 禁用',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间,自动更新',
  `is_deleted` tinyint DEFAULT '0' COMMENT '0 = 未删除,1 = 已删除',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_name` (`name`,`is_deleted`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='部门表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `department`
--

LOCK TABLES `department` WRITE;
/*!40000 ALTER TABLE `department` DISABLE KEYS */;
INSERT INTO `department` VALUES (1,'技术部',0,2,1,1,'2026-08-29 01:04:49','2026-08-29 01:04:49',0),(2,'客服部',0,3,2,1,'2026-08-29 01:04:51','2026-08-29 01:04:51',0),(3,'市场部',0,NULL,3,1,'2026-08-29 01:04:51','2026-08-29 01:04:51',0);
/*!40000 ALTER TABLE `department` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `evaluation`
--

DROP TABLE IF EXISTS `evaluation`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `evaluation` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '评价id,主键',
  `ticket_id` bigint NOT NULL COMMENT '被评价的工单id',
  `evaluation_id` bigint DEFAULT NULL,
  `target_user_id` bigint NOT NULL COMMENT '被评价人id,动作承受者',
  `score` tinyint NOT NULL COMMENT '平分,1-5',
  `content` varchar(500) DEFAULT NULL COMMENT '评价内容',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间,自动更新',
  `is_deleted` tinyint DEFAULT '0' COMMENT '0=未删除,1=已删除',
  PRIMARY KEY (`id`),
  KEY `idx_ticket_id` (`ticket_id`),
  KEY `idx_target_user_id` (`target_user_id`),
  CONSTRAINT `chk_score` CHECK ((`score` between 1 and 5))
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='评价表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `evaluation`
--

LOCK TABLES `evaluation` WRITE;
/*!40000 ALTER TABLE `evaluation` DISABLE KEYS */;
INSERT INTO `evaluation` VALUES (1,5,2,3,5,'处理很快，态度很好！','2026-08-29 01:05:49','2026-08-29 01:05:49',0),(2,2,3,2,4,'基本解决，响应稍慢。','2026-08-29 01:05:49','2026-08-29 01:05:49',0);
/*!40000 ALTER TABLE `evaluation` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `priority`
--

DROP TABLE IF EXISTS `priority`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `priority` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '优先级id,主键',
  `name` varchar(30) NOT NULL COMMENT '优先级名称,例如 低 紧急',
  `level` int NOT NULL COMMENT '优先级数值,1 低 2中 3高 4紧急,用于比较大小',
  `color` varchar(20) DEFAULT NULL COMMENT '前端标签颜色,例如 红色 黄色',
  `sort_order` int DEFAULT '0' COMMENT '排序号',
  `status` tinyint DEFAULT '1' COMMENT '1=启用,0=禁用',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间,自动更新',
  `is_deleted` tinyint DEFAULT '0' COMMENT '0 = 未删除,1 = 已删除',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='工单优先级表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `priority`
--

LOCK TABLES `priority` WRITE;
/*!40000 ALTER TABLE `priority` DISABLE KEYS */;
INSERT INTO `priority` VALUES (1,'紧急',1,'#f56c6c',1,1,'2026-08-29 01:04:52','2026-08-29 01:04:52',0),(2,'高',2,'#e6a23c',2,1,'2026-08-29 01:04:52','2026-08-29 01:04:52',0),(3,'中',3,'#409eff',3,1,'2026-08-29 01:04:52','2026-08-29 01:04:52',0),(4,'低',4,'#909399',4,1,'2026-08-29 01:04:53','2026-08-29 01:04:53',0);
/*!40000 ALTER TABLE `priority` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ticket`
--

DROP TABLE IF EXISTS `ticket`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ticket` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '工单id,主键',
  `title` varchar(100) NOT NULL COMMENT '工单标题,列表页面展示用',
  `description` text NOT NULL COMMENT '工单详细描述',
  `ticket_type_id` bigint NOT NULL COMMENT '工单类型id,关联ticket_type',
  `priority_id` bigint NOT NULL COMMENT '优先级id,关联priority',
  `department_id` bigint NOT NULL COMMENT '归属部门id',
  `submitter_id` bigint NOT NULL COMMENT '提交人id',
  `assignee_id` bigint DEFAULT NULL COMMENT '处理人id,领导指派后填入',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '0待分配,1处理中,2已解决,3已驳回,4已挂起,5已撤回,6已关闭',
  `resolve_note` text COMMENT '处理说明,解决时填写',
  `reject_reason` text COMMENT '驳回原因,驳回时填写',
  `suspend_reason` text COMMENT '挂起原因',
  `assigned_time` datetime DEFAULT NULL COMMENT '分配时间',
  `resolve_time` datetime DEFAULT NULL,
  `closed_time` datetime DEFAULT NULL COMMENT '关闭时间',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间,自动更新',
  `is_deleted` tinyint DEFAULT '0' COMMENT '0=未删除,1=已删除',
  PRIMARY KEY (`id`),
  KEY `idx_submitter` (`submitter_id`),
  KEY `idx_assignee` (`assignee_id`),
  KEY `idx_department` (`department_id`),
  KEY `idx_status` (`status`),
  KEY `idx_create_time` (`create_time`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='工单表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ticket`
--

LOCK TABLES `ticket` WRITE;
/*!40000 ALTER TABLE `ticket` DISABLE KEYS */;
INSERT INTO `ticket` VALUES (1,'电脑蓝屏无法开机','上午开机时突然蓝屏，重启后依然蓝屏，无法进入系统。',1,1,1,2,NULL,0,NULL,NULL,NULL,NULL,NULL,NULL,'2026-08-29 01:05:10','2026-08-29 01:05:10',0),(2,'OA系统登录超时','登录OA系统时经常提示连接超时，刷新几次才能进去。',2,2,1,3,2,1,NULL,NULL,NULL,'2026-08-29 09:30:00',NULL,NULL,'2026-08-29 01:05:10','2026-08-29 01:05:10',0),(3,'申请开通ERP系统权限','新入职员工需要开通ERP系统的采购模块权限。',4,3,1,1,NULL,0,NULL,NULL,NULL,NULL,NULL,NULL,'2026-08-29 01:05:11','2026-08-29 01:05:11',0),(4,'报销系统上传发票失败','上传发票图片时一直报格式错误，换了图片也一样。',2,4,2,3,NULL,3,NULL,'请先确认发票格式为PDF或JPG，且单张不超过2MB',NULL,NULL,NULL,NULL,'2026-08-29 01:05:11','2026-08-29 01:05:11',0),(5,'打印机无法打印','连接公司打印机后提示脱机，无法打印文件。',1,3,2,2,3,2,'重启打印服务后恢复正常',NULL,NULL,'2026-08-29 10:00:00','2026-08-29 11:20:00',NULL,'2026-08-29 01:05:41','2026-08-29 01:05:41',0),(6,'电脑蓝屏','我开了三个软件,电脑莫名其妙蓝屏关机了',1,1,2,1,NULL,0,NULL,NULL,NULL,NULL,NULL,NULL,'2026-08-29 01:13:51','2026-08-29 01:13:51',0),(7,'生产环境数据库磁盘空间告警','磁盘使用率超过90%，需要扩容或清理',2,1,1,2,1,1,NULL,NULL,NULL,NULL,NULL,NULL,'2026-08-29 01:26:47','2026-08-29 01:26:47',0),(8,'官网首页图片加载异常','部分用户反馈图片加载失败',3,2,1,3,1,0,NULL,NULL,NULL,NULL,NULL,NULL,'2026-08-29 01:26:48','2026-08-29 01:26:48',0),(9,'申请外网访问测试环境权限','需要配置防火墙规则',1,3,1,1,2,0,NULL,NULL,NULL,NULL,NULL,NULL,'2026-08-29 01:26:49','2026-08-29 01:26:49',0),(10,'新员工入职需要开通邮箱','请开通 XX 账号邮箱',2,2,1,1,2,1,NULL,NULL,NULL,NULL,NULL,NULL,'2026-08-29 01:26:49','2026-08-29 01:26:49',0),(11,'会议室投影仪报修','已修复',3,3,1,1,3,2,'已更换灯泡',NULL,NULL,NULL,NULL,NULL,'2026-08-29 01:26:49','2026-08-29 01:26:49',0),(12,'申请测试环境扩容','已处理完毕',4,2,1,1,3,5,NULL,NULL,NULL,NULL,NULL,NULL,'2026-08-29 01:26:49','2026-08-29 01:26:49',0),(13,'内网邮箱附件发送超时','小附件也发送失败',2,2,1,2,3,1,NULL,NULL,NULL,NULL,NULL,NULL,'2026-08-29 01:26:49','2026-08-29 01:26:49',0),(14,'客户管理系统修改密码提示错误','请协助排查',1,3,1,3,2,0,NULL,NULL,NULL,NULL,NULL,NULL,'2026-08-29 01:26:49','2026-08-29 01:26:49',0);
/*!40000 ALTER TABLE `ticket` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ticket_type`
--

DROP TABLE IF EXISTS `ticket_type`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ticket_type` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '类型id,主键',
  `name` varchar(50) NOT NULL COMMENT '类型名称',
  `description` varchar(255) DEFAULT NULL COMMENT '类型描述',
  `sort_order` int DEFAULT '0' COMMENT '排序号',
  `status` tinyint DEFAULT '1' COMMENT '1 = 启用,2 = 禁用',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间,自动更新',
  `is_deleted` tinyint DEFAULT '0' COMMENT '0 = 未删除,1 = 已删除',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='工单类型表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ticket_type`
--

LOCK TABLES `ticket_type` WRITE;
/*!40000 ALTER TABLE `ticket_type` DISABLE KEYS */;
INSERT INTO `ticket_type` VALUES (1,'硬件故障','电脑、打印机等设备问题',1,1,'2026-08-29 01:04:53','2026-08-29 01:04:53',0),(2,'软件问题','系统、办公软件问题',2,1,'2026-08-29 01:04:53','2026-08-29 01:04:53',0),(3,'网络问题','网络连接、WiFi问题',3,1,'2026-08-29 01:04:53','2026-08-29 01:04:53',0),(4,'账号权限','账号登录、权限申请',4,1,'2026-08-29 01:04:54','2026-08-29 01:04:54',0);
/*!40000 ALTER TABLE `ticket_type` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '用户id,主键',
  `username` varchar(50) NOT NULL COMMENT '用户登入名,唯一不可改',
  `password` varchar(100) NOT NULL COMMENT '密码(BCrypt加密储存)',
  `real_name` varchar(50) NOT NULL COMMENT '真实姓名,页面展示用',
  `phone` varchar(20) DEFAULT NULL COMMENT '手机号',
  `email` varchar(100) DEFAULT NULL COMMENT '邮箱',
  `avatar` varchar(255) DEFAULT NULL COMMENT '头像url',
  `department_id` bigint DEFAULT NULL,
  `role` tinyint NOT NULL DEFAULT '0' COMMENT '1 = 普通员工,2 = 部门领导,3 = 管理员',
  `status` tinyint DEFAULT '1' COMMENT '1 = 启用,0 = 禁用',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间,自动更新',
  `is_deleted` tinyint DEFAULT '0' COMMENT '0 = 未删除,1 = 已删除',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_username` (`username`),
  KEY `idx_department` (`department_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='用户表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (1,'admin','e10adc3949ba59abbe56e057f20f883e','系统管理员','13800000001','admin@ts.com',NULL,1,1,1,'2026-08-29 01:04:21','2026-08-29 01:05:09',0),(2,'zhangwei','e10adc3949ba59abbe56e057f20f883e','张伟','13800000002','zw@ts.com',NULL,1,0,1,'2026-08-29 01:04:21','2026-08-29 01:05:09',0),(3,'lili','e10adc3949ba59abbe56e057f20f883e','李丽','13800000003','ll@ts.com',NULL,2,0,1,'2026-08-29 01:04:21','2026-08-29 01:05:10',0),(4,'two','123','又又','19359313402','2634116101@qq.com',NULL,2,1,1,'2026-08-29 01:12:06','2026-08-29 01:12:06',0),(5,'two2','e10adc3949ba59abbe56e057f20f883e','youyou','19359313402','two@outlook.com',NULL,NULL,0,1,'2026-08-29 01:16:33','2026-08-29 01:16:33',0);
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-23 23:33:15
