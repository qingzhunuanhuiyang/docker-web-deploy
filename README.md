\# Docker Compose 容器化Web部署项目

\## 技术栈

Docker + Docker-Compose + Nginx反向代理 + Python后端 + Vue前端 + MariaDB



\## 项目简介

模拟中小企业网站完整容器化上线环境，一条命令编排整套服务：

1\. Nginx承载前端静态资源，配置反向代理转发后端API，处理前后端跨域；

2\. 前后端、数据库容器隔离，统一运行环境，解决“本地能跑服务器不能跑”；

3\. 通过docker-compose统一管理容器生命周期。



\## 常用运维命令

\# 后台启动全部服务

docker-compose up -d

\# 查看运行容器

docker-compose ps

\# 查看实时日志

docker-compose logs -f

\# 停止并销毁容器

docker-compose down



\## 部署踩坑记录

在虚拟机环境测试时遇到Docker镜像拉取超时context deadline exceeded；

解决方案：修改/etc/docker/daemon.json配置国内镜像加速器，重启Docker服务。

