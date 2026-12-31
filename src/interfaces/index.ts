export interface PostSection {
    title?: string;
    subTitle?: string;
    headindSubTitle?: string;
    // imgHeadindSubTitle?: string;
    image: string;
    content: string;
}

export interface PostCategory {
    name: string;
    color: string;
    bgColor: string;
}

export interface Post {
    id: number;
    title: string;
    author: string;
    description: string;
    image: string;
    date: string;
    categories: PostCategory[];
    sections: PostSection[];
}

export interface PostsInterface {
    posts: Post[];
    currentPage: number;
    postsPerPage: number;
    selectedCategory: string;
}


export interface NavItemInterface {
    content: string;
    route: string;
}

export interface NavInterface {
    navItems: NavItemInterface[];
}

export interface ThemeState {
    isDarkMode: boolean;
}
export interface FooterSocial {
    label: string;
    href: string;
}

export interface FooterProps {
    links?: FooterSocial[];
}

