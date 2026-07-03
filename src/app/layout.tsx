import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
	title: "Fontzen",
	description:
		"O fontzen é um sistema para gerenciamento de fontes, permitindo visualizar, instalar, desinstalar, deletar e conferir previews.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={cn("font-sans", geist.variable)}>
			<body>{children}</body>
		</html>
	);
}
