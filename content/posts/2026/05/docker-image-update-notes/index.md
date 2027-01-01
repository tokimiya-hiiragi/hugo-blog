{
  "title": "写给自己的docker镜像更新总结",
  "date": "2026-05-04",
  "ShowToc": true,
  "description": "本次更新nas的docker镜像步骤总结",
  "url": "/articles/docker-image-update-notes/",
  "aliases": [
    "/posts/docker-image-update-notes/"
  ],
  "tags": [
    "javascript",
    "Nodejs",
    "Nuxt.js"
  ],
  "categories": [
    "技术随笔"
  ]
}

# step1

本地打镜像 

```powershell
docker build --platform linux/amd64 -t my-blog:nas .
docker save -o my-blog-nas.tar my-blog:nas
```

# step2

把本地镜像tar上传到nas上，从docker部署容器

## 需要填写环境变量如下

```env
DATABASE_PATH=/app/data/blog.sqlite
ADMIN_SESSION_SECRET=change-this-in-local-dev
MEDIA_STORAGE_DIR=/app/public/uploads
MEDIA_PUBLIC_BASE=/uploads
NUXT_PUBLIC_SITE_URL=http://localhost:3000
NUXT_PUBLIC_SITE_NAME=My Blog
NUXT_PUBLIC_SITE_SUBTITLE=Content-first personal blog starter
HOST=0.0.0.0
PORT=3000
RUN_DB_MIGRATIONS=false
```

## 设置持久化存储

```text
/share/Container/my-blog/data -> /app/data
/share/Container/my-blog/uploads -> /app/public/uploads
```

# step3

部署后如果ip改变，需要修改内网穿透：

## frp
https://www.natfrp.com/tunnel/

qq登录。需要修改后重启容器

## cloudflare

https://dash.cloudflare.com/

github登录。修改后不需要重启
