'use client'

import PaymentMethodModal from '@/components/modals/payment-method.model'
import { Button } from '@/components/ui/button'
import usePaymentMethod from '@/hooks/use-payment-method'
import useTranslate from '@/hooks/use-transalte'
import { FaRegCreditCard } from 'react-icons/fa6'

const AddPaymentMethod = () => {
  const t = useTranslate()
  const { onOpen, onClose } = usePaymentMethod()

  return (
    <>
      <Button
        className='mx-auto w-fit'
        size={'lg'}
        rounded={'full'}
        onClick={onOpen}
      >
        <span>{t('addPaymentMethod')}</span>
        <FaRegCreditCard className='ml-2' />
      </Button>
      <PaymentMethodModal />
    </>
  )
}

export default AddPaymentMethod
