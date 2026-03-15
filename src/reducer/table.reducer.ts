  
  type InitialStateType = {
    page: number;
    limit: number;
    category: string;
  }
  
  
  export const initialState:InitialStateType = {
    page: 1,
    limit:5,
    category:''

  };

  export const tableReducer = (state:any, action:any) => {
    switch (action.type) {
      case 'NEXT-PAGE':
        return { ...state, page: state.page + 1 };
      case 'PREV-PAGE':
        return { ...state, page: state.page - 1 };
      case 'SET-CATEGORY':
        return { ...state, category: action.payload };
      case 'SET-LIMIT':
        return { ...state, limit: action.payload };
      default:
        return state;
    }}
  
