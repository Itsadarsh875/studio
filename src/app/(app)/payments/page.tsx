

"use client";

import { transactions, getUserById } from "@/lib/data";
import type { Transaction } from "@/lib/types";
import { ArrowDownLeft, ArrowUpRight, QrCode, Send, HandCoins, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { format, formatDistanceToNow } from "date-fns";
import Image from "next/image";

const statusIcons = {
  completed: <ArrowUpRight className="h-5 w-5 text-green-500" />,
  pending: <Clock className="h-5 w-5 text-yellow-500" />,
  failed: <ArrowUpRight className="h-5 w-5 text-red-500" />,
};

const typeIcons = {
    sent: <ArrowUpRight className="h-6 w-6 text-red-500" />,
    received: <ArrowDownLeft className="h-6 w-6 text-green-500" />,
    requested: <HandCoins className="h-6 w-6 text-yellow-500" />,
}


export default function PaymentsPage() {
  const balance = 2450.75; // Mock balance

  return (
    <div className="flex h-full flex-col">
      <header className="flex h-16 shrink-0 items-center justify-between border-b px-6">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          UPI Payments
        </h1>
        <Button variant="ghost" size="icon">
          <QrCode className="h-6 w-6" />
        </Button>
      </header>
      <div className="flex flex-1 flex-col bg-background/80">
        <div className="p-4 md:p-6">
          <Card className="overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground shadow-lg">
            <CardContent className="p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="text-sm uppercase tracking-wider text-primary-foreground/80">
                            UPI Wallet Balance
                        </div>
                        <div className="text-4xl font-bold">
                            ₹{balance.toLocaleString("en-IN")}
                        </div>
                    </div>
                     <Image src="/upi-logo.svg" alt="UPI Logo" width={60} height={20} />
                </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-3 gap-2 px-4 md:px-6">
            <Button variant="secondary" className="flex-col h-auto py-3">
                <Send className="h-6 w-6 mb-1"/>
                <span className="text-xs font-medium">Send Money</span>
            </Button>
            <Button variant="secondary" className="flex-col h-auto py-3">
                <HandCoins className="h-6 w-6 mb-1"/>
                <span className="text-xs font-medium">Request Money</span>
            </Button>
            <Button variant="secondary" className="flex-col h-auto py-3">
                <QrCode className="h-6 w-6 mb-1"/>
                <span className="text-xs font-medium">Scan & Pay</span>
            </Button>
        </div>


        <div className="p-4 md:p-6 flex-1 flex flex-col">
          <h2 className="text-lg font-semibold text-foreground mb-2 px-2 font-headline">Recent Activity</h2>
          <ScrollArea className="flex-1">
            <div className="space-y-2">
              {transactions.map((txn) => (
                <TransactionItem key={txn.id} transaction={txn} />
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}


function TransactionItem({ transaction }: { transaction: Transaction }) {
    const icon = typeIcons[transaction.type];
    const amountPrefix = transaction.type === 'received' ? '+' : '-';
    const amountColor = transaction.type === 'received' ? 'text-green-500' : transaction.type === 'sent' ? 'text-red-500' : 'text-yellow-500';

    return (
        <div className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-secondary">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
               {icon}
            </div>
            <div className="flex-1">
                <div className="font-semibold">{transaction.peer}</div>
                 <p className="text-sm text-muted-foreground">
                    {transaction.type === 'received' ? 'Received via UPI' : transaction.type === 'sent' ? 'Paid via UPI' : 'Requested via UPI'}
                </p>
                <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(transaction.timestamp), { addSuffix: true })}
                </p>
            </div>
            <div className="text-right">
                <div className={cn("font-bold text-lg", amountColor)}>
                    {amountPrefix}₹{transaction.amount.toLocaleString('en-IN')}
                </div>
                <div className={cn("text-xs capitalize",
                    transaction.status === 'completed' && 'text-green-500',
                    transaction.status === 'pending' && 'text-yellow-500',
                    transaction.status === 'failed' && 'text-red-500'
                )}>
                    {transaction.status}
                </div>
            </div>
        </div>
    )

}
