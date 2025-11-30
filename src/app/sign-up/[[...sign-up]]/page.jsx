import { SignUp } from '@clerk/nextjs'

export default function Page() {
  return <div className='h-[calc(100vh -96px)]  w-scren p-3 flex items-center justify-center'>
      <SignUp />
    </div>
}