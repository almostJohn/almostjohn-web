import type * as React from "react";
import { cn } from "@/util/cn";

export function Separator({
	className,
	...props
}: React.ComponentProps<"span">) {
	return (
		<span
			className={cn("w-full border-t border-neutral-800", className)}
			{...props}
		/>
	);
}
