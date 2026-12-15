import { useDispatch, useSelector, useStore } from 'react-redux'
import type { AppDispatch, AppStore, RootState } from './store'

// Use throughout your app instead of plain `useDispatch` and `useSelector`

// បញ្ចូន action type and data​ ទៅកាន់ reducer
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()

// ចាប់យករាល់តម្លៃ state​ ដែលបាន update ដើម្បី update view
export const useAppSelector = useSelector.withTypes<RootState>()


export const useAppStore = useStore.withTypes<AppStore>()