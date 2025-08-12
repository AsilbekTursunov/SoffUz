import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

interface ISelect {
	title?: string
	values: string[]
	onSelect?: (value: string) => void
}

export function CustomSelect({ title, onSelect, values }: ISelect) {
	return (
		<Select onValueChange={onSelect} >
			<SelectTrigger className='w-[180px] text-xl font-bold font-poppins bg-white'>
				<SelectValue className='' placeholder={title || 'Select'} />
			</SelectTrigger>
			<SelectContent>
				{values.map(item => (
					<SelectItem key={item} className=' capitalize' value={item}>
						{item}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	)
}
