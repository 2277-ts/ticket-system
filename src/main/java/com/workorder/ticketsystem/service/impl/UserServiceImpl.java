package com.workorder.ticketsystem.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.workorder.ticketsystem.Exception.BusinessException;
import com.workorder.ticketsystem.entity.User;
import com.workorder.ticketsystem.mapper.UserMapper;
import com.workorder.ticketsystem.service.UserService;
import org.springframework.stereotype.Service;
import org.springframework.util.DigestUtils;

@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {


    //用户注册
    @Override
    public Object register(User user) {
        //接收前端传来的user对象
        User existUser = getByUsername(user.getUsername());
        if(existUser != null){
            throw new BusinessException("用户名已存在");
        }
        //由里到外,取出密码,转成字节数组,加密,塞回user对象,
        user.setPassword(DigestUtils.md5DigestAsHex(user.getPassword().getBytes()));
        save(user);
        return null;
    }

    //用户登入
    @Override
    public User login(String username, String password) {
        User user = getByUsername(username);
        if(user == null){
            throw new BusinessException("用户名不存在");
        }
        //比较数据库里的密码和前端传过来的密码是否一样
        if(!user.getPassword().equals(DigestUtils.md5DigestAsHex(password.getBytes()))){
            throw new BusinessException("密码错误");
        }
        //用户名和密码都一致,返回user对象,登入成功
        return user;
    }

    //用户修改密码
    @Override
    public Object updatePassword(String username, String oldPassword, String newPassword) {
        //根据用户名去数据库查,得到这个用户的信息
        User user = getByUsername(username);
        if(user == null){
            throw new BusinessException("用户名不存在");
        }
        if(!user.getPassword().equals(DigestUtils.md5DigestAsHex(oldPassword.getBytes()))){
            throw new BusinessException("旧密码错误");
        }
        //mps自带的方法,根据user对象的id,去数据库里找到相关记录,把修改过的字段更新进去
        //UPDATE user SET password = 'e10adc3949ba59abbe56e057f20f883e' WHERE id = 1
        updateById(user);
        return null;
    }

    //用户找回(忘记)密码
    @Override
    public Object forgetPassword(String username, String newPassword) {
        //根据用户名去数据库查询,拿到这个用户的信息
        User user = getByUsername(username);
        if(user == null){
            throw new BusinessException("用户名不存在");
        }
        //把新密码加密后设置到旧密码上
        user.setPassword(DigestUtils.md5DigestAsHex(newPassword.getBytes()));
        //依旧数据库根据id同步更新信息
        updateById(user);

        return null;
    }

    //根据用户名查用户
    @Override
    public User getByUsername(String username) {
        //查询条件构造器,lambda写法可以避免字段名错
        LambdaQueryWrapper<User> wrapper = new LambdaQueryWrapper<>();
        //方法引用,比较,数据库前端,当前名字 相同就返回
        wrapper.eq(User::getUsername,username);
        return getOne(wrapper);
    }
}
