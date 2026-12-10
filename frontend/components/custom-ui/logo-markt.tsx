import { cn } from "cn";
import { ShoppingBasket } from "lucide-react";
interface LogoMarktProperties {
    reverse?: boolean
    withoutTitle?: boolean;
}

export default function LogoMarkt({ withoutTitle = false, reverse = false }: LogoMarktProperties) {
    return (
        <div className={cn("flex items-center gap-3", reverse && "flex-col ")}>
            <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
                <ShoppingBasket className="size-5" aria-hidden="true" />
            </span>
            {!withoutTitle && <div className={cn(reverse && "flex flex-col justify-center items-center")}>
                <p className="text-sm font-bold tracking-tight">BTG Markt</p>
                <p className="text-xs text-muted-foreground">MHD-Verwaltung</p>
            </div>}
        </div>
    )

}