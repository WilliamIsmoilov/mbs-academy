interface Props {
  title: string
  desc: string
}

const FormHeader = ({ title, desc }: Props) => {
  return (
    <>
      <div>
        <h2 className='font-spaceGrotesk text-xl font-bold'>{title}</h2>
        <p className='text-xs text-muted-foreground'>{desc}</p>
      </div>
    </>
  )
}

export default FormHeader
