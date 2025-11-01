export type CommandRequest = {
    command: string;
  };
  
  export type ApiResponse = {
    success: boolean;
    message?: string;
    data?: any;
  };