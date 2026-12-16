import { useGetUserQuery, useGetUserTasksStatisticsQuery } from '../shared/api';
import { getFromLocalStorage } from '../shared/helpers'
import { Header } from '../shared/ui';
import { AppRouter } from './routes'
import './styles/App.css'

// TODO: Переместить этот запрос? мб в Header
function App() {
  const token = getFromLocalStorage('access_token')
  const { data: user } = useGetUserQuery(undefined, {
    skip: !token,
  });

  // const { data: stat } = useGetUserTasksStatisticsQuery(undefined, {
  //   skip: !token,
  // })


  return (
    <>
      <Header />
      <main className='mt-8 px-10'>
        <AppRouter />
      </main>
    </>
  )
}

export default App
