/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from 'react'

import { cn } from '@/lib/utils'

const Table = React.forwardRef<HTMLTableElement, React.HTMLAttributes<HTMLTableElement> & { className?: string }>(
    ({ className, ...props }, ref) => (
        <div className="relative shadow w-full overflow-auto bg-slate-100 rounded-lg p-1.5">
            <table ref={ref} className={cn('w-full caption-bottom text-sm', className)} {...props} />
        </div>
    )
)
Table.displayName = 'Table'

const TableHeader = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement> & { className?: string }
>(({ className, ...props }, ref) => <thead ref={ref} className={cn('', className)} {...props} />)
TableHeader.displayName = 'TableHeader'

const TableBody = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement> & { className?: string }
>(({ className, ...props }, ref) => (
    <tbody ref={ref} className={cn('[&_tr:last-child]:border-0', className)} {...props} />
))
TableBody.displayName = 'TableBody'

const TableFooter = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement> & { className?: string }
>(({ className, ...props }, ref) => (
    <tfoot ref={ref} className={cn('border-t bg-muted/50 font-medium [&>tr]:last:border-b-0', className)} {...props} />
))
TableFooter.displayName = 'TableFooter'

const TableRow = React.forwardRef<
    HTMLTableRowElement,
    React.HTMLAttributes<HTMLTableRowElement> & { className?: string }
>(({ className, ...props }, ref) => (
    <tr ref={ref} className={cn('data-[state=selected]:bg-muted', className)} {...props} />
))
TableRow.displayName = 'TableRow'

const TableHead = React.forwardRef<
    HTMLTableCellElement,
    React.ThHTMLAttributes<HTMLTableCellElement> & { className?: string }
>(({ className, ...props }, ref) => (
    <th
        ref={ref}
        className={cn(
            'ps-2 pe-6 py-[0.6rem] text-start text-base font-semibold [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
            className
        )}
        {...props}
    />
))
TableHead.displayName = 'TableHead'

const TableCell = React.forwardRef<
    HTMLTableCellElement,
    React.TdHTMLAttributes<HTMLTableCellElement> & { className?: string }
>(({ className, ...props }, ref) => (
    <td
        ref={ref}
        className={cn(
            'p-2 align-middle border-b-4 border-slate-100 bg-white mb-2 text-base font-medium [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
            className
        )}
        {...props}
    />
))
TableCell.displayName = 'TableCell'

type DefaultTableProps = {
    columns: {
        title: string
        dataIndex: string | number
        render?: (value: any, record: any) => React.ReactNode
    }[]
    dataSources: {
        [key: string]: React.ReactNode
    }[]
}

function DefaultTable({ columns, dataSources }: DefaultTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    {columns.map((column) => (
                        <TableHead key={`head-${column.dataIndex}`}>{column.title}</TableHead>
                    ))}
                </TableRow>
            </TableHeader>

            <TableBody>
                {dataSources.map((row, index) => (
                    <TableRow key={index}>
                        {columns.map((column) => (
                            <TableCell key={`cell-${column.dataIndex}`} className="w-min truncate whitespace-nowrap">
                                {column.render ? column.render(row[column.dataIndex], row) : row[column.dataIndex]}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, DefaultTable }
