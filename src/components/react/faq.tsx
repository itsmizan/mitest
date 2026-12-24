import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

type FaqItem = {
  q: string
  a: string
}

export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <Accordion
      defaultValue={["faq-0"]}
      className="mx-auto w-full max-w-3xl rounded-xl border border-border bg-card px-4 text-card-foreground"
    >
      {items.map((item, index) => (
        <AccordionItem key={index} value={`faq-${index}`}>
          <AccordionTrigger className="py-4 text-base">{item.q}</AccordionTrigger>
          <AccordionContent className="text-muted-foreground">
            <p className="m-0">{item.a}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
