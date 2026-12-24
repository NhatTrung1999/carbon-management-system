import {
  createSlice,
  type ActionReducerMapBuilder,
  type AsyncThunk,
  type PayloadAction,
} from '@reduxjs/toolkit';
import autosendcmsApi, {
  type CMSQuery,
  type CMSQueryCat9AndCat12,
} from '../api/autosendcms';
import type { DateFactoryFilter } from '../types/query';
import type {
  ILogCat1AndCat4Payload,
  ILogCat5Payload,
  ILogCat9AndCat12Payload,
} from '../types/loggingcms';
import type { ILogCat7Payload } from '../types/loggingcat7';
import { addLoadingMatchers, createApiThunk } from './helpers';

/** One row in the format the CMS integration API expects (also written to the log). */
export type CMSRecord = Record<string, unknown>;

// Data prefetched for the "Send to CMS" button of each category.
interface CMSLists {
  autoSendCMSCat1AndCat4: ILogCat1AndCat4Payload[];
  autoSendCMSCat5: ILogCat5Payload[];
  autoSendCMSCat6: CMSRecord[];
  autoSendCMSCat6Accommodation: CMSRecord[];
  autoSendCMSCat7: ILogCat7Payload[];
  autoSendCMSCat9AndCat12: ILogCat9AndCat12Payload[];
}

interface AutoSendCMSState extends CMSLists {
  /** Newest request of each list; replies to older requests are ignored. */
  requestIds: Partial<Record<keyof CMSLists, string>>;
  loading: boolean;
  error: string | null;
}

const initialState: AutoSendCMSState = {
  autoSendCMSCat1AndCat4: [],
  autoSendCMSCat5: [],
  autoSendCMSCat6: [],
  autoSendCMSCat6Accommodation: [],
  autoSendCMSCat7: [],
  autoSendCMSCat9AndCat12: [],
  requestIds: {},
  loading: false,
  error: null,
};

export const fetchDataAutoSendCMSCat1AndCat4 = createApiThunk<
  ILogCat1AndCat4Payload[],
  CMSQuery
>('autosendcms/cat1-and-cat4', autosendcmsApi.getCat1AndCat4);

export const fetchDataAutoSendCMSCat5 = createApiThunk<
  ILogCat5Payload[],
  CMSQuery
>('autosendcms/cat5', autosendcmsApi.getCat5);

export const fetchDataAutoSendCMSCat6 = createApiThunk<
  CMSRecord[],
  DateFactoryFilter
>('autosendcms/cat6', autosendcmsApi.getCat6);

export const fetchDataAutoSendCMSCat6Accommodation = createApiThunk<
  CMSRecord[],
  DateFactoryFilter
>('autosendcms/cat6-accommodation', autosendcmsApi.getCat6Accommodation);

export const fetchDataAutoSendCMSCat7 = createApiThunk<
  ILogCat7Payload[],
  DateFactoryFilter
>('autosendcms/cat7', autosendcmsApi.getCat7);

export const fetchDataAutoSendCMSCat9AndCat12 = createApiThunk<
  ILogCat9AndCat12Payload[],
  CMSQueryCat9AndCat12
>('autosendcms/cat9-and-cat12', autosendcmsApi.getCat9AndCat12);

/** Empties a list, so its button has nothing to send until new rows arrive. */
const emptyList = (
  state: AutoSendCMSState,
  list: keyof CMSLists,
  requestId?: string,
) => {
  state[list] = [];
  state.requestIds[list] = requestId;
};

/**
 * Wires a thunk to its list. The old rows go as soon as a new request starts, and only the newest
 * request fills the list, so a failed or late reply never leaves the rows of another search to send.
 */
const addCMSListCases = <K extends keyof CMSLists, Q>(
  builder: ActionReducerMapBuilder<AutoSendCMSState>,
  thunk: AsyncThunk<CMSLists[K], Q, { rejectValue: string }>,
  list: K,
) => {
  builder
    .addCase(thunk.pending, (state, action) =>
      emptyList(state, list, action.meta.requestId),
    )
    .addCase(thunk.fulfilled, (state, action) => {
      if (state.requestIds[list] !== action.meta.requestId) return;
      (state as CMSLists)[list] = action.payload;
    });
};

const autosendcmsSlice = createSlice({
  name: 'autosendcms',
  initialState,
  reducers: {
    clearCMSRows: (state, action: PayloadAction<keyof CMSLists>) =>
      emptyList(state, action.payload),
  },
  extraReducers: (builder) => {
    addCMSListCases(
      builder,
      fetchDataAutoSendCMSCat1AndCat4,
      'autoSendCMSCat1AndCat4',
    );
    addCMSListCases(builder, fetchDataAutoSendCMSCat5, 'autoSendCMSCat5');
    addCMSListCases(builder, fetchDataAutoSendCMSCat6, 'autoSendCMSCat6');
    addCMSListCases(
      builder,
      fetchDataAutoSendCMSCat6Accommodation,
      'autoSendCMSCat6Accommodation',
    );
    addCMSListCases(builder, fetchDataAutoSendCMSCat7, 'autoSendCMSCat7');
    addCMSListCases(
      builder,
      fetchDataAutoSendCMSCat9AndCat12,
      'autoSendCMSCat9AndCat12',
    );

    addLoadingMatchers(
      builder,
      fetchDataAutoSendCMSCat1AndCat4,
      fetchDataAutoSendCMSCat5,
      fetchDataAutoSendCMSCat6,
      fetchDataAutoSendCMSCat6Accommodation,
      fetchDataAutoSendCMSCat7,
      fetchDataAutoSendCMSCat9AndCat12,
    );
  },
});

export const { clearCMSRows } = autosendcmsSlice.actions;

export default autosendcmsSlice.reducer;
