import { principalUserMock } from "entities/user";
import { setUserInfo } from "entities/user";
import { useEffect, type ReactNode } from "react";
import { useDispatch } from "react-redux";

interface InitProviderPropsType {
    children?: ReactNode;
}

export const InitProvider = ({ children }: InitProviderPropsType) => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setUserInfo(principalUserMock));
    }, [dispatch]);

    return <>{children}</>;
};
