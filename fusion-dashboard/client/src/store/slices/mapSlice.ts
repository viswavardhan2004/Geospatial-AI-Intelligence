import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface MapState {
  center: [number, number];
  zoom: number;
  selectedId: string | null;
  filters: {
    types: string[];
    dateRange: [string | null, string | null];
    boundingBox: [number, number, number, number] | null;
  };
}

const initialState: MapState = {
  center: [51.505, -0.09], // Default London, change as needed
  zoom: 13,
  selectedId: null,
  filters: {
    types: ['OSINT', 'HUMINT', 'IMINT'],
    dateRange: [null, null],
    boundingBox: null,
  },
};

const mapSlice = createSlice({
  name: 'map',
  initialState,
  reducers: {
    setCenter: (state, action: PayloadAction<[number, number]>) => {
      state.center = action.payload;
    },
    setZoom: (state, action: PayloadAction<number>) => {
      state.zoom = action.payload;
    },
    setSelectedId: (state, action: PayloadAction<string | null>) => {
      state.selectedId = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<MapState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
});

export const { setCenter, setZoom, setSelectedId, setFilters } = mapSlice.actions;
export default mapSlice.reducer;
