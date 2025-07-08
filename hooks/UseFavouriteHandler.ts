import { FavoriteService } from '@/services/Favorite'
import { useState, useEffect } from 'react'

interface CardData {
  id: string | number
  [key: string]: any
}

type FavListKey =
  | 'favUnitList'
  | 'favProjectList'
  | 'favDeveloperList'
  | 'favUpcommingList'

const useFavorite = (CardData: CardData | null, favListKey: FavListKey) => {
  const [heartClicked, setHeartClicked] = useState<boolean>(false)

  const addToFavHandler = () => {
    setHeartClicked((prev) => !prev)

    if (!heartClicked) {
      FavoriteService.addToFavList(CardData, favListKey)
    } else {
      if (CardData?.id !== undefined) {
        FavoriteService.removeFromFavList(Number(CardData.id), favListKey)
      }
    }
  }

  const getFavouriteData = async () => {
    const unitsData = await FavoriteService.getAllList('favUnitList')
    const projectsData = await FavoriteService.getAllList('favProjectList')
    const developersData = await FavoriteService.getAllList('favDeveloperList')

    const isFav =
      unitsData?.some((item: CardData) => item?.id === CardData?.id) ||
      projectsData?.some((item: CardData) => item?.id === CardData?.id) ||
      developersData?.some((item: CardData) => item?.id === CardData?.id)

    setHeartClicked(isFav)
  }

  useEffect(() => {
    if (CardData) {
      getFavouriteData()
    }
  }, [CardData])

  return { heartClicked, addToFavHandler }
}

export default useFavorite
