package com.workorder.ticketsystem.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.workorder.ticketsystem.entity.User;

public interface UserService extends IService<User> {
    //省略public abstract 虚方法

    Object register(User user);
    User login(String username,String password);
    Object updatePassword(String username, String oldPassword, String newPassword);
    Object forgetPassword(String username, String newPassword);
    User getByUsername(String username);

}
