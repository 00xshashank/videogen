import auth from '@/lib/auth'
import { toNextJsHandler } from 'better-auth/next-js'

export const { POST, GET } = toNextJsHandler(auth)

// export const GET = (request: Request) => {
//     console.log("Called api/auth get function")

//     return nextJsHandler.GET(request)
// }

// export const POST = (request: Request) => {
//     console.log("Called api/auth post function")

//     return nextJsHandler.POST(request)
// }