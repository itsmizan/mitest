import * as React from "react"
import { Button } from "@/components/ui/button"

type ButtonProps = React.ComponentProps<typeof Button>

export function LinkButton({ href, ...props }: ButtonProps & { href: string }) {
  return <Button render={<a href={href} />} {...props} />
}
