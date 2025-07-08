import { eventTypes, ISort } from '@/types/filter'

const EVENTS_TYPES: eventTypes[] = [
  {
    name: 'EVENTS',
    id: 'events',
  },
  {
    name: 'LAUNCH',
    id: 'launch',
  },
]

const MULTISELECT_NAMES_TO_FILTERS: Record<string, string> = {
  Developer: 'developer_name',
  Area: 'district_id',
  Project: 'project_name',
  UnitType: 'type_name',
}

const UNIT_SORT_DATA: ISort[] = [
  {
    label: 'SORT_BY_LOWEST_PRICE',
    value: 'price',
  },
  {
    label: 'SORT_BY_HIGHIEST_PRICE',
    value: '-price',
  },
  {
    label: 'SORT_BY_MOST_POPULAR',
    value: 'order',
  },
]
const PROJECT_SORT_DATA: ISort[] = [
  {
    label: 'SORT_BY_LOWEST_PRICE',
    value: 'starts_from',
  },
  {
    label: 'SORT_BY_HIGHIEST_PRICE',
    value: '-starts_from',
  },
]

const UPCOMING_SORT_DATA: ISort[] = [
  {
    label: 'SORT_NEWEST',
    value: 'launch_date',
  },
  {
    label: 'SORT_OLDEST',
    value: '-launch_date',
  },
]
const BLOG_SORT_DATA: ISort[] = [
  {
    label: 'SORT_NEWEST',
    value: 'created_at',
  },
  {
    label: 'SORT_OLDEST',
    value: '-created_at',
  },
]

enum FilterKey {
  HIDE_SOLD_OUT = 'hide_sold_out',
  READY_TO_MOVE = 'ready_to_move',
  NATURE = 'nature',
  TYPE_NAME = 'type_name',
  PROJECT_NAME = 'project_name',
  DEVELOPER_NAME = 'developer_name',
  DISTRICT_ID = 'district_id',
  DELIVERY_DATE = 'delivery_date',
  BEDROOMS = 'no_of_bedrooms',
  BATHS = 'no_of_baths',
  PRICE_MIN = 'price_gte',
  PRICE_MAX = 'price_lte',
  DOWN_PAYMENT_MIN = 'down_payment_gte',
  DOWN_PAYMENT_MAX = 'down_payment_lte',
  AREA_MIN = 'area_squared_gte',
  AREA_MAX = 'area_squared_lte',
  PRINCERANE = 'priceRange',
  FILTERS = 'filters',
}

enum NOTSHOWNPARAMS {
  HIDE_SOLD_OUT = 'hide_sold_out',
  READY_TO_MOVE = 'ready_to_move',
  PRICE_MIN = 'price_gte',
  PRICE_MAX = 'price_lte',
  DOWN_PAYMENT_MIN = 'down_payment_gte',
  DOWN_PAYMENT_MAX = 'down_payment_lte',
  AREA_MIN = 'area_squared_gte',
  AREA_MAX = 'area_squared_lte',
  VIEW = 'view',
  ORDERING = 'ordering',
  PAGE = 'page',
  FILTERS = 'filters',
  SELECTED_UNIT = 'selectedUnit',
}

export {
  EVENTS_TYPES,
  MULTISELECT_NAMES_TO_FILTERS,
  UNIT_SORT_DATA,
  UPCOMING_SORT_DATA,
  PROJECT_SORT_DATA,
  BLOG_SORT_DATA,
  FilterKey,
  NOTSHOWNPARAMS,
}
