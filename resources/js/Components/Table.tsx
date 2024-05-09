/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from 'react'

import { cn } from '@/lib/utils'

const Table = React.forwardRef<HTMLTableElement, React.HTMLAttributes<HTMLTableElement> & { className?: string }>(
    ({ className, ...props }, ref) => (
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg bg-[#f4f4f8] px-1.5 pb-2">
            <table
                ref={ref}
                className={cn('w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400', className)}
                {...props}
            />
        </div>
    )
)
Table.displayName = 'Table'

const TableHeader = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement> & { className?: string }
>(({ className, ...props }, ref) => (
    <thead ref={ref} className={cn('text-xs bg-none text-gray-700 [&>tr]:border-none', className)} {...props} />
))
TableHeader.displayName = 'TableHeader'

const TableBody = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement> & { className?: string }
>(({ className, ...props }, ref) => (
    <tbody ref={ref} className={cn('[&_tr:first-child]:rounded-lg [&_tr:last-child]:border-0', className)} {...props} />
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
    <tr
        ref={ref}
        className={cn('[&>td]:odd:bg-white [&>td]:even:bg-gray-50 border-b data-[state=selected]:bg-muted', className)}
        {...props}
    />
))
TableRow.displayName = 'TableRow'

const TableHead = React.forwardRef<
    HTMLTableCellElement,
    React.ThHTMLAttributes<HTMLTableCellElement> & { className?: string }
>(({ className, ...props }, ref) => (
    <th
        ref={ref}
        className={cn(
            'text-content px-6 py-2 text-base font-semibold [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
            className
        )}
        {...props}
    />
))
TableHead.displayName = 'TableHead'

const TableCell = React.forwardRef<
    HTMLTableCellElement,
    React.TdHTMLAttributes<HTMLTableCellElement> & { className?: string; colspan?: string }
>(({ className, ...props }, ref) => (
    <td
        ref={ref}
        className={cn(
            'align-middle text-content px-6 py-2 text-base font-medium [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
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
                        <TableHead key={`head-${column.dataIndex}`} className="py-4">
                            {column.title}
                        </TableHead>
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
                {dataSources.length === 0 && (
                    <TableRow className="font-medium text-lg py-12 text-center">
                        <TableCell colspan="100%" className="py-12 opacity-50">
                            Table empty.
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>
    )
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, DefaultTable }
