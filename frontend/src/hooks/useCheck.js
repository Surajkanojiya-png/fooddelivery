import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { fetchuser } from "../api/authapicall";
import { toast } from "react-hot-toast";

const useCheck = () => {
  const navigate = useNavigate();

  const {
    data: user,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["currentUser"],
    queryFn: fetchuser,
    retry: false,
    staleTime: 5000,
    cacheTime: 10000,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    onError: (error) => {
      const message =
        error?.response?.data?.error ||
        "Failed to check authentication";
      toast.error(message);
    },
  });

  return { user, isLoading, isError };
};

export default useCheck;
