import proxy from "express-http-proxy"

export const proxyWithHeader=(serviceUrl: string)=>{
    return proxy(serviceUrl, {
        proxyReqOptDecorator:(proxyReqOpts, srcReq: any)=>{
            if(srcReq.user){
                proxyReqOpts.headers["x-user-id"]=srcReq.user.userId
            }
            return proxyReqOpts
        }
      })
}