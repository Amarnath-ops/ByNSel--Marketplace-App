import { useState } from "react"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../ui/avatar"
import { Button } from "../ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../ui/empty"
import Login from "../LoginModal"
export function EmptyAvatar() {

  const [loginModal, setLoginModal] = useState(false)
  return (
    <Empty className="h-[80vh]">
      <EmptyHeader>
        <EmptyMedia variant="default">
          <Avatar className="size-12">
            <AvatarImage
              src="https://github.com/shadcn.png"
              className="grayscale"
            />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>You’re not logged in</EmptyTitle>
        <EmptyDescription>
           Please log in to access This Page.
        </EmptyDescription>
      </EmptyHeader>
      <Button className="bg-slate-100 text-black px-7 py-5" onClick={()=>setLoginModal(true)}>Login</Button>
      {loginModal&&<Login setLoginModal={setLoginModal}/>}
    </Empty>
  )
}