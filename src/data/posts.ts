import type { Post } from "../interfaces";

export const posts: Post[] = [


    {
        id: 1,
        title: "Bill Walsh leadership lessons",
        author: "Alec Whitten ",
        description: "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?How do you create compelling presentations that wow your colleagues and impress your managers? Learn how to organize your ideas, communicate your research, and present your design decisions with confidence.",
        image: "/imgpost8.png",
        date: "1 Jan 2023",
        categories: [
            { name: "Leadership", color: "text-[#6941C6]", bgColor: "bg-[#F9F5FF]" },
            { name: "Management", color: "text-[#363F72]", bgColor: "bg-[#F8F9FC]" },
        ],
        sections: [
            {
                title: "Introduction",
                subTitle: "The importance of great UX design",
                headindSubTitle: "Creating experiences users love",
                image: "/imgpost7.png",
                content: "Great user experience design goes beyond creating beautiful interfaces. It focuses on understanding users, solving their problems, and making every interaction simple and meaningful."
            },
            {
                title: "Understand Your Audience",
                subTitle: "Know who you are designing for",
                headindSubTitle: "Research is the foundation",
                image: "/imgpost2.png",
                content: "Before starting any design project, take time to understand your audience. Explore their needs, behaviors, goals, and challenges to create solutions that truly make a difference."
            },
            {
                title: "Build a Clear Structure",
                subTitle: "Organize information effectively",
                headindSubTitle: "Make navigation effortless",
                image: "/imgpost3.png",
                content: "A clear structure helps users find what they need without confusion. Use meaningful sections, consistent layouts, and intuitive navigation to improve the overall experience."
            }
        ]
    },
    {
        id: 2,
        title: "PM mental models",
        author: "Demi WIlkinson • ",
        description: "Mental models are simple expressions of complex processes or relationships. Discover how design systems help teams create consistent digital products. From reusable components to shared design guidelines, learn how to build a foundation that makes collaboration easier.",
        image: "/imgpost9.png",
        date: "1 Jan 2023",
        categories: [
            { name: "Design", color: "text-[#6941C6]", bgColor: "bg-[#F9F5FF]" },
            { name: "Development", color: "text-[#027A48]", bgColor: "bg-[#ECFDF3]" },
            { name: "Technology", color: "text-[#175CD3]", bgColor: "bg-[#EFF8FF]" },
        ],
        sections: [
            {
                title: "Introduction",
                subTitle: "Why design systems matter",
                headindSubTitle: "Consistency across every product",
                image: "/imgpost1.png",
                content: "A design system provides a shared language for designers and developers. It helps teams maintain consistency while reducing repetitive work across different projects."
            },
            {
                title: "Create Your Foundations",
                subTitle: "Start with colors and typography",
                headindSubTitle: "Build a visual language",
                image: "/imgpost3.png",
                content: "Define your colors, typography, spacing, and visual principles before creating components. These foundations make every design decision easier and more consistent."
            },
            {
                title: "Build Reusable Components",
                subTitle: "Make your workflow more efficient",
                headindSubTitle: "Reuse instead of repeating",
                image: "/imgpost4.png",
                content: "Reusable components help teams build interfaces faster. Buttons, cards, inputs, and navigation elements should follow consistent rules and remain easy to maintain."
            }
        ]
    },
    {
        id: 3,
        title: "What is Wireframing?",
        author: "Candice Wu • ",
        description: "Introduction to Wireframing and its Principles. Learn from the best in the industry. Typography plays a major role in how people experience digital content. Explore font selection, hierarchy, readability, and practical techniques for creating beautiful interfaces.",
        image: "/imgpost10.png",
        date: " 1 Jan 2023",
        categories: [
            {
                name: "Design",
                color: "text-[#6941C6]",
                bgColor: "bg-[#F9F5FF]",
            },
            {
                name: "Research",
                color: "text-[#3538CD]",
                bgColor: "bg-[#EEF4FF]",
            },
        ],
        sections: [
            {
                title: "Introduction",
                subTitle: "Typography is more than choosing fonts",
                headindSubTitle: "Give your content a voice",
                image: "/imgpost4.png",
                content: "Typography influences readability, personality, and the overall feeling of a digital product. The right type choices can make information easier to understand."
            },
            {
                title: "Choose the Right Font",
                subTitle: "Find fonts that match your brand",
                headindSubTitle: "Balance personality and readability",
                image: "/imgpost5.png",
                content: "Consider the purpose of your product and the people using it. Choose typefaces that support your visual identity while remaining comfortable to read."
            },
            {
                title: "Create Visual Hierarchy",
                subTitle: "Help readers understand information",
                headindSubTitle: "Make important content stand out",
                image: "/imgpost6.png",
                content: "Use different font sizes, weights, and line heights to organize information. A clear hierarchy helps readers scan pages and understand the most important messages."
            }
        ]
    },
    {
        id: 4,
        title: "How collaboration makes us better designers",
        author: "Natali Craig • ",
        description: "Collaboration can make our teams stronger, and our individual designs better. A productive creative workflow helps you turn ideas into meaningful results. Explore practical methods for planning projects, managing your time, and staying focused.",
        image: "/imgpost11.png",
        date: " 1 Jan 2023",
        categories: [
            {
                name: "Design",
                color: "text-[#6941C6]",
                bgColor: "bg-[#F9F5FF]",
            },
            {
                name: "Research",
                color: "text-[#3538CD]",
                bgColor: "bg-[#EEF4FF]",
            },
        ],
        sections: [
            {
                title: "Start With a Plan",
                subTitle: "Give every project a clear direction",
                headindSubTitle: "Turn ideas into actionable steps",
                image: "/imgpost2.png",
                content: "Planning helps you understand what needs to be done and when. Break large projects into smaller tasks and establish realistic goals before starting."
            },
            {
                title: "Manage Your Time",
                subTitle: "Focus on what matters most",
                headindSubTitle: "Create space for deep work",
                image: "/imgpost3.png",
                content: "Organize your day around important tasks and avoid unnecessary distractions. Working in focused sessions can help you make meaningful progress."
            },
            {
                title: "Review Your Progress",
                subTitle: "Learn from every project",
                headindSubTitle: "Improve your process continuously",
                image: "/imgpost7.png",
                content: "Take time to review your results and identify areas that could be improved. Small adjustments can make your future creative workflow more effective."
            }
        ]
    },
    {
        id: 5,
        title: "Our top 10 Javascript frameworks to use",
        author: "Drew Cano • ",
        description: "JavaScript frameworks make development easy with extensive features and functionalities. A strong brand is built through more than a memorable logo. Learn how visual identity, messaging, values, and customer experiences work together to create a recognizable brand.",
        image: "/imgpost12.png",
        date: " 1 Jan 2023",
        categories: [
            { name: "Software Development", color: "text-[#027A48]", bgColor: "bg-[#ECFDF3]" },
            { name: "Tools", color: "text-[#C11574]", bgColor: "bg-[#FDF2FA]" },
            { name: "SaaS", color: "text-[#C01048]", bgColor: "bg-[#FFF1F3]" },
        ],
        sections: [
            {
                title: "What Is Branding?",
                subTitle: "Build an identity people remember",
                headindSubTitle: "More than a visual appearance",
                image: "/imgpost1.png",
                content: "Branding is the process of shaping how people recognize and understand a business. It includes visual elements, communication, values, and customer experiences."
            },
            {
                title: "Define Your Identity",
                subTitle: "Understand your brand personality",
                headindSubTitle: "Create a consistent message",
                image: "/imgpost4.png",
                content: "A clear brand identity helps people understand what makes your business different. Define your purpose, audience, values, and communication style."
            },
            {
                title: "Build Brand Recognition",
                subTitle: "Create meaningful connections",
                headindSubTitle: "Consistency creates familiarity",
                image: "/imgpost6.png",
                content: "Consistent visual elements and messaging make your brand easier to recognize. Maintain the same identity across your website, social media, and marketing materials."
            }
        ]
    },
    {
        id: 6,
        title: "Podcast: Creating a better CX Community",
        author: "Orlando Diggs • ",
        description: "Starting a community doesn’t need to be complicated, but how do you get started? Starting a community doesn’t need to be complicated, but how do you get started? Great products start with a deep understanding of their users. Discover research methods that help teams identify customer needs and make more informed product decisions.",
        image: "/imgpost13.png",
        date: " 1 Jan 2023",
        categories: [
            { name: "Podcasts", color: "text-[#6941C6]", bgColor: "bg-[#F9F5FF]" },
            { name: "Customer Success", color: "text-[#363F72]", bgColor: "bg-[#F8F9FC]" },
        ],
        sections: [
            {
                title: "Research Fundamentals",
                subTitle: "Understand people before designing",
                headindSubTitle: "Start with meaningful questions",
                image: "/imgpost2.png",
                content: "User research helps teams understand the problems people face. Begin by identifying your research goals and preparing questions that encourage honest feedback."
            },
            {
                title: "Choose Research Methods",
                subTitle: "Collect useful information",
                headindSubTitle: "Every method has a purpose",
                image: "/imgpost5.png",
                content: "Interviews, surveys, and usability tests provide different perspectives. Select methods based on your goals, available resources, and the type of information you need."
            },
            {
                title: "Analyze Your Findings",
                subTitle: "Turn observations into insights",
                headindSubTitle: "Make research actionable",
                image: "/imgpost7.png",
                content: "Organize your findings into patterns and meaningful insights. Share the results with your team and use them to guide product improvements."
            }
        ]
    },
    {
        id: 7,
        title: "A practical introduction to web accessibility",
        author: "Drew Cano • ",
        description: "Accessibility makes digital experiences more inclusive. Learn how to improve navigation, color contrast, semantic structure, and content so more people can use your website.",
        image: "/imgpost7.png",
        date: "28 Apr 2023",
        categories: [
            { name: "Accessibility", color: "text-[#027A48]", bgColor: "bg-[#ECFDF3]" },
            { name: "Development", color: "text-[#175CD3]", bgColor: "bg-[#EFF8FF]" },
        ],
        sections: [
            {
                title: "Why Accessibility Matters",
                subTitle: "Design for different abilities",
                headindSubTitle: "Everyone deserves a better experience",
                image: "/imgpost3.png",
                content: "Accessible websites make information and services easier to use for people with different abilities. Accessibility should be considered throughout the design and development process."
            },
            {
                title: "Improve Navigation",
                subTitle: "Make websites easier to explore",
                headindSubTitle: "Support keyboard interactions",
                image: "/imgpost4.png",
                content: "Clear navigation, descriptive labels, and keyboard support help visitors move through your website. Use semantic HTML to make the structure easier to understand."
            },
            {
                title: "Check Your Design",
                subTitle: "Identify accessibility problems",
                headindSubTitle: "Test before publishing",
                image: "/imgpost6.png",
                content: "Review color contrast, text readability, image descriptions, and interactive elements. Regular testing helps identify issues before they affect your visitors."
            }
        ]
    },
    {
        id: 8,
        title: "The art of creating engaging content",
        author: "Orlando Diggs • ",
        description: "Creating engaging content requires a clear message and a strong understanding of your audience. Explore ways to tell better stories and keep readers interested.",
        image: "/imgpost1.png",
        date: "9 May 2023",
        categories: [
            { name: "Content", color: "text-[#C11574]", bgColor: "bg-[#FDF2FA]" },
            { name: "Marketing", color: "text-[#175CD3]", bgColor: "bg-[#EFF8FF]" },
        ],
        sections: [
            {
                title: "Know Your Readers",
                subTitle: "Understand audience interests",
                headindSubTitle: "Write with a clear purpose",
                image: "/imgpost5.png",
                content: "Understanding your readers helps you create relevant and useful content. Think about their questions, interests, and the information they are looking for."
            },
            {
                title: "Tell Better Stories",
                subTitle: "Make your message memorable",
                headindSubTitle: "Connect ideas with real experiences",
                image: "/imgpost2.png",
                content: "Stories help readers connect with information. Use clear examples and meaningful details to make your ideas easier to understand and remember."
            },
            {
                title: "Keep Improving",
                subTitle: "Learn from audience feedback",
                headindSubTitle: "Create content that delivers value",
                image: "/imgpost7.png",
                content: "Review how people interact with your content and identify opportunities to improve. Focus on providing useful information rather than simply publishing more frequently."
            }
        ]
    },
    {
        id: 9,
        title: "Exploring the future of digital products",
        author: "Megan Smith • ",
        description: "Digital products continue to evolve as technology and user expectations change. Explore emerging ideas and the principles that help teams build useful experiences.",
        image: "/imgpost2.png",
        date: "21 May 2023",
        categories: [
            { name: "Technology", color: "text-[#175CD3]", bgColor: "bg-[#EFF8FF]" },
            { name: "Product", color: "text-[#6941C6]", bgColor: "bg-[#F9F5FF]" },
        ],
        sections: [
            {
                title: "Digital Experiences",
                subTitle: "How products are changing",
                headindSubTitle: "Technology meets human needs",
                image: "/imgpost3.png",
                content: "Digital products are becoming more connected and personalized. Successful experiences combine useful technology with simple interactions that solve real problems."
            },
            {
                title: "Understand New Trends",
                subTitle: "Explore changing expectations",
                headindSubTitle: "Stay curious and adaptable",
                image: "/imgpost6.png",
                content: "Keeping up with technology helps teams discover new opportunities. Evaluate trends carefully and consider whether they provide genuine value to your users."
            },
            {
                title: "Build for the Future",
                subTitle: "Create flexible solutions",
                headindSubTitle: "Think beyond today's requirements",
                image: "/imgpost4.png",
                content: "Flexible products are easier to improve as needs change. Focus on strong foundations, thoughtful decisions, and continuous learning throughout development."
            }
        ]
    },
    {
        id: 10,
        title: "Designing dashboards that make sense",
        author: "Alec Whitten • ",
        description: "Dashboards should make complex information easier to understand. Discover how to organize data, create visual hierarchy, and design interfaces that support better decisions.",
        image: "/imgpost3.png",
        date: "4 Jun 2023",
        categories: [
            { name: "Dashboard", color: "text-[#3538CD]", bgColor: "bg-[#EEF4FF]" },
            { name: "Data", color: "text-[#027A48]", bgColor: "bg-[#ECFDF3]" },
        ],
        sections: [
            {
                title: "Start With User Goals",
                subTitle: "Understand what people need to see",
                headindSubTitle: "Information should have a purpose",
                image: "/imgpost1.png",
                content: "A useful dashboard starts with understanding its audience. Identify the questions users need answered and prioritize the information that supports their decisions."
            },
            {
                title: "Organize the Information",
                subTitle: "Create a clear visual hierarchy",
                headindSubTitle: "Make important data easy to find",
                image: "/imgpost5.png",
                content: "Group related information and use consistent spacing, labels, and visual patterns. Avoid displaying unnecessary data that distracts users from important insights."
            },
            {
                title: "Improve Data Clarity",
                subTitle: "Choose appropriate visualizations",
                headindSubTitle: "Make numbers meaningful",
                image: "/imgpost7.png",
                content: "Charts and indicators should communicate information clearly. Select visualization types that match the data and provide enough context for users to understand the results."
            }
        ]
    },
    {
        id: 11,
        title: "How to build a memorable portfolio",
        author: "Sarah Chen • ",
        description: "Your portfolio is an opportunity to communicate your skills and creative thinking. Learn how to select projects, explain your process, and present your work professionally.",
        image: "/imgpost4.png",
        date: "17 Jun 2023",
        categories: [
            { name: "Portfolio", color: "text-[#6941C6]", bgColor: "bg-[#F9F5FF]" },
            { name: "Career", color: "text-[#C11574]", bgColor: "bg-[#FDF2FA]" },
        ],
        sections: [
            {
                title: "Choose Your Best Work",
                subTitle: "Quality matters more than quantity",
                headindSubTitle: "Show projects with purpose",
                image: "/imgpost2.png",
                content: "Choose projects that demonstrate your strengths and interests. A focused portfolio makes it easier for visitors to understand your experience and the value you can provide."
            },
            {
                title: "Explain Your Process",
                subTitle: "Show how you solve problems",
                headindSubTitle: "Tell the story behind each project",
                image: "/imgpost6.png",
                content: "Describe the challenges, decisions, and results behind your work. Explaining your process gives people a better understanding of your thinking and problem-solving skills."
            },
            {
                title: "Keep It Updated",
                subTitle: "Make your portfolio relevant",
                headindSubTitle: "Let your progress be visible",
                image: "/imgpost3.png",
                content: "Review your portfolio regularly and replace outdated work with stronger examples. Keep your contact information and project descriptions clear and accurate."
            }
        ]
    },
    {
        id: 12,
        title: "Mastering the basics of color theory",
        author: "James Wilson • ",
        description: "Color can influence mood, attention, and visual communication. Learn the fundamentals of color theory and discover how to create balanced palettes for digital interfaces.",
        image: "/imgpost5.png",
        date: "30 Jun 2023",
        categories: [
            { name: "Color Theory", color: "text-[#C11574]", bgColor: "bg-[#FDF2FA]" },
            { name: "Design", color: "text-[#6941C6]", bgColor: "bg-[#F9F5FF]" },
        ],
        sections: [
            {
                title: "Understanding Color",
                subTitle: "Learn the basic color relationships",
                headindSubTitle: "Every color communicates something",
                image: "/imgpost1.png",
                content: "Color theory helps designers understand how colors interact. Learning about hue, saturation, and brightness provides a useful foundation for making visual decisions."
            },
            {
                title: "Create a Color Palette",
                subTitle: "Build a balanced combination",
                headindSubTitle: "Give every color a role",
                image: "/imgpost4.png",
                content: "A practical palette includes colors with clearly defined roles. Choose primary, secondary, background, and accent colors that work together across your interface."
            },
            {
                title: "Apply Colors Consistently",
                subTitle: "Create a recognizable visual identity",
                headindSubTitle: "Balance beauty and usability",
                image: "/imgpost7.png",
                content: "Use colors consistently and consider readability when combining foreground and background shades. Test your palette in different interface situations before finalizing it."
            }
        ]
    },
    {
        id: 13,
        title: "A beginner's guide to React components",
        author: "Tom Cook • ",
        description: "React components make it easier to build reusable user interfaces. Learn how to organize your code, pass information through props, and create maintainable application structures.",
        image: "/imgpost6.png",
        date: "12 Jul 2023",
        categories: [
            { name: "React", color: "text-[#175CD3]", bgColor: "bg-[#EFF8FF]" },
            { name: "Development", color: "text-[#027A48]", bgColor: "bg-[#ECFDF3]" },
        ],
        sections: [
            {
                title: "What Are Components?",
                subTitle: "Break interfaces into smaller pieces",
                headindSubTitle: "Build reusable UI elements",
                image: "/imgpost2.png",
                content: "Components are independent pieces of a user interface. They allow developers to organize layouts into smaller parts that are easier to understand and maintain."
            },
            {
                title: "Working With Props",
                subTitle: "Share data between components",
                headindSubTitle: "Make components flexible",
                image: "/imgpost3.png",
                content: "Props allow parent components to pass information to child components. They make it possible to reuse the same component with different content and settings."
            },
            {
                title: "Organize Your Project",
                subTitle: "Keep your code maintainable",
                headindSubTitle: "Create a clear folder structure",
                image: "/imgpost5.png",
                content: "A thoughtful project structure makes it easier to locate components, styles, and application logic. Organize files according to their responsibilities and keep related code together."
            }
        ]
    },
    {
        id: 14,
        title: "The power of minimal website design",
        author: "Emily Johnson • ",
        description: "Minimal design is about removing unnecessary distractions while keeping essential information accessible. Explore how simplicity can improve usability and create more focused experiences.",
        image: "/imgpost7.png",
        date: "25 Jul 2023",
        categories: [
            { name: "Minimalism", color: "text-[#6941C6]", bgColor: "bg-[#F9F5FF]" },
            { name: "Web Design", color: "text-[#3538CD]", bgColor: "bg-[#EEF4FF]" },
        ],
        sections: [
            {
                title: "The Meaning of Minimalism",
                subTitle: "Focus on what really matters",
                headindSubTitle: "Less clutter, more clarity",
                image: "/imgpost1.png",
                content: "Minimal design focuses on essential elements and removes unnecessary visual complexity. The goal is to make interfaces easier to understand without sacrificing functionality."
            },
            {
                title: "Use Space Effectively",
                subTitle: "Give content room to breathe",
                headindSubTitle: "Spacing improves readability",
                image: "/imgpost4.png",
                content: "Whitespace creates separation between elements and helps users understand content relationships. Thoughtful spacing can make even information-rich pages feel more organized."
            },
            {
                title: "Keep the Experience Simple",
                subTitle: "Make interactions intuitive",
                headindSubTitle: "Simplicity should support usability",
                image: "/imgpost6.png",
                content: "Avoid unnecessary controls and decorative elements that compete for attention. Keep important actions visible and make common tasks easy to complete."
            }
        ]
    },
    {
        id: 15,
        title: "Building better habits for creative people",
        author: "Mia Thompson • ",
        description: "Creativity grows through practice and consistency. Discover simple habits that can help you stay inspired, overcome creative blocks, and make progress on your personal projects.",
        image: "/imgpost1.png",
        date: "8 Aug 2023",
        categories: [
            { name: "Lifestyle", color: "text-[#C11574]", bgColor: "bg-[#FDF2FA]" },
            { name: "Productivity", color: "text-[#027A48]", bgColor: "bg-[#ECFDF3]" },
        ],
        sections: [
            {
                title: "Build a Daily Routine",
                subTitle: "Make time for creativity",
                headindSubTitle: "Small actions create progress",
                image: "/imgpost3.png",
                content: "A consistent routine creates opportunities to practice creative skills. Set aside dedicated time for experimenting, learning, and working on ideas without unnecessary pressure."
            },
            {
                title: "Find Inspiration",
                subTitle: "Explore different perspectives",
                headindSubTitle: "Stay curious about the world",
                image: "/imgpost5.png",
                content: "Inspiration can come from books, conversations, nature, and everyday experiences. Explore different subjects and collect ideas that might influence your future projects."
            },
            {
                title: "Overcome Creative Blocks",
                subTitle: "Keep moving when ideas feel difficult",
                headindSubTitle: "Progress does not require perfection",
                image: "/imgpost7.png",
                content: "Creative blocks are a normal part of the process. Try changing your environment, taking a short break, or approaching the problem from a different perspective."
            }
        ]
    },
    {
        id: 16,
        title: "Essential principles of mobile app design",
        author: "Alex Morgan • ",
        description: "Mobile interfaces require careful attention to space, navigation, and interaction. Learn practical principles for creating applications that feel natural and easy to use.",
        image: "/imgpost2.png",
        date: "19 Aug 2023",
        categories: [
            { name: "Mobile Design", color: "text-[#3538CD]", bgColor: "bg-[#EEF4FF]" },
            { name: "UX", color: "text-[#6941C6]", bgColor: "bg-[#F9F5FF]" },
        ],
        sections: [
            {
                title: "Design for Small Screens",
                subTitle: "Make every pixel count",
                headindSubTitle: "Prioritize essential content",
                image: "/imgpost4.png",
                content: "Mobile screens have limited space, so interfaces should focus on the most important information. Organize content carefully and avoid unnecessary visual elements."
            },
            {
                title: "Improve Touch Interactions",
                subTitle: "Make controls comfortable to use",
                headindSubTitle: "Design for real-world behavior",
                image: "/imgpost6.png",
                content: "Buttons and interactive elements should be easy to identify and operate. Consider how people hold their devices and interact with the screen using their fingers."
            },
            {
                title: "Create Simple Navigation",
                subTitle: "Help users move between screens",
                headindSubTitle: "Keep important actions accessible",
                image: "/imgpost3.png",
                content: "Clear navigation helps users understand where they are and how to reach important features. Use familiar patterns and consistent navigation behavior."
            }
        ]
    },
    {
        id: 17,
        title: "How storytelling improves product marketing",
        author: "Rachel Adams • ",
        description: "Good marketing communicates more than product features. Learn how storytelling can help businesses explain their value, connect with customers, and build stronger relationships.",
        image: "/imgpost3.png",
        date: "2 Sep 2023",
        categories: [
            { name: "Marketing", color: "text-[#175CD3]", bgColor: "bg-[#EFF8FF]" },
            { name: "Storytelling", color: "text-[#C11574]", bgColor: "bg-[#FDF2FA]" },
        ],
        sections: [
            {
                title: "Why Stories Matter",
                subTitle: "Make your message memorable",
                headindSubTitle: "Connect beyond product features",
                image: "/imgpost5.png",
                content: "Stories help people understand why a product matters. They create context around customer problems and show how a solution can make a meaningful difference."
            },
            {
                title: "Understand Customer Needs",
                subTitle: "Put the audience at the center",
                headindSubTitle: "Talk about real challenges",
                image: "/imgpost2.png",
                content: "Effective product stories begin with understanding customer motivations. Identify their goals and challenges before explaining how your product supports them."
            },
            {
                title: "Share a Clear Message",
                subTitle: "Communicate your value",
                headindSubTitle: "Keep the story focused",
                image: "/imgpost7.png",
                content: "A strong marketing message should be clear and relevant. Focus on one central idea and support it with examples that help customers understand the benefits."
            }
        ]
    },
    {
        id: 18,
        title: "A simple guide to frontend performance",
        author: "David Kim • ",
        description: "Website performance affects how people experience your product. Discover practical ways to improve loading speed, optimize assets, and create smoother frontend experiences.",
        image: "/imgpost4.png",
        date: "14 Sep 2023",
        categories: [
            { name: "Performance", color: "text-[#027A48]", bgColor: "bg-[#ECFDF3]" },
            { name: "Frontend", color: "text-[#175CD3]", bgColor: "bg-[#EFF8FF]" },
        ],
        sections: [
            {
                title: "Understand Performance",
                subTitle: "Why speed matters",
                headindSubTitle: "A faster experience feels better",
                image: "/imgpost1.png",
                content: "Frontend performance influences how quickly visitors can interact with a website. Improving loading times can make digital experiences feel more responsive and reliable."
            },
            {
                title: "Optimize Your Images",
                subTitle: "Reduce unnecessary asset sizes",
                headindSubTitle: "Deliver images efficiently",
                image: "/imgpost6.png",
                content: "Large image files can slow down page loading. Choose suitable formats, resize images appropriately, and avoid loading assets that visitors do not need."
            },
            {
                title: "Review Your Code",
                subTitle: "Keep your application efficient",
                headindSubTitle: "Measure before making changes",
                image: "/imgpost5.png",
                content: "Performance tools can help identify slow operations and unnecessary rendering. Measure your application regularly and prioritize improvements based on their real impact."
            }
        ]
    },
    {
        id: 19,
        title: "Grid system for better Design User Interface",
        author: "Olivia Rhye  ",
        description: "A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate. If you’ve been to New York City and have walked the streets, it is easy to figure out how to get from one place to another because of the grid system that the city is built on. Just as the predictability of a city grid helps locals and tourists get around easily, so do webpage grids provide a structure that guides users and designers alike. Because of their consistent reference point, grids improve page readability and scannability and allow people to quickly get where they need to go.A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate. A successful social media strategy starts with clear goals and useful content. Learn how to understand your audience, choose suitable platforms, and build a consistent online presence.",
        image: "/imgpost2.png",
        date: " 1 Jan 2023",
        categories: [
            { name: "Design", color: "text-[#6941C6]", bgColor: "bg-[#F9F5FF]" },

            { name: "Interface", color: "text-[#C11574]", bgColor: "bg-[#FDF2FA]" },
        ],
        sections: [
            {
                title: "Set Your Goals",
                subTitle: "Know what you want to achieve",
                headindSubTitle: "Start with a clear strategy",
                image: "/imgpost6.png",
                content: "Clear goals help you understand what success looks like. Decide whether you want to increase awareness, build a community, or share useful information."
            },
            {
                title: "Choose Your Platforms",
                subTitle: "Reach the right audience",
                headindSubTitle: "Focus on meaningful channels",
                image: "/imgpost5.png",
                content: "Different social platforms attract different audiences and support different content formats. Choose the channels that match your audience and communication goals."
            },
            {
                title: "Measure Your Results",
                subTitle: "Understand what works",
                headindSubTitle: "Use insights to improve",
                image: "/imgpost7.png",
                content: "Review engagement, audience growth, and content performance to understand what resonates with people. Use these insights to improve your future publishing strategy."
            }
        ]
    },
    {
        id: 20,
        title: "Building your API Stack",
        author: "Lana Steiner  • ",
        description: "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and manag...Turning an idea into a successful product takes research, planning, teamwork, and iteration. Explore the key stages that help teams move from an early concept to a useful solution.",
        image: "/imgpost4.png",
        date: "1 Jan 2023",
        categories: [
            { name: "Design", color: "text-[#027A48]", bgColor: "bg-[#ECFDF3]" },
            { name: "Research", color: "text-[#C11574]", bgColor: "bg-[#FDF2FA]" },
        ],
        sections: [
            {
                title: "Discover the Opportunity",
                subTitle: "Start with a real problem",
                headindSubTitle: "Great products solve meaningful needs",
                image: "/imgpost1.png",
                content: "Every successful product begins with an opportunity to improve something. Research the market, understand potential users, and identify problems worth solving."
            },
            {
                title: "Plan and Build",
                subTitle: "Turn your concept into a solution",
                headindSubTitle: "Create, test, and learn",
                image: "/imgpost3.png",
                content: "Create a clear plan and focus on the most important features first. Build an initial version, collect feedback, and use what you learn to improve the product."
            },
            {
                title: "Launch and Improve",
                subTitle: "Keep learning after release",
                headindSubTitle: "A product grows through iteration",
                image: "/imgpost7.png",
                content: "Launching a product is only one step in its journey. Monitor how people use it, listen to feedback, and continue making improvements based on real needs."
            },]
    },


    {
        id: 21,
        title: "Migrating to Linear 101",
        author: " ",
        description: "Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get",
        image: "/imgpost3.png",
        date: "Sunday , 1 Jan 2023",

        categories: [
            {
                name: "Design",
                color: "text-[#026AA2]",
                bgColor: "bg-[#F0F9FF]",
            },
            {
                name: "Research",
                color: "text-[#C11574]",
                bgColor: "bg-[#FDF2FA]",
            },

        ],

        sections: [
            {
                title: "Introduction",
                subTitle: "The importance of great UX design",
                headindSubTitle: "Creating experiences users love",
                image: "/imgpost7.png",
                content: "Great user experience design goes beyond creating beautiful interfaces. It focuses on understanding users, solving their problems, and making every interaction simple and meaningful."
            },
            {
                title: "Understand Your Audience",
                subTitle: "Know who you are designing for",
                headindSubTitle: "Research is the foundation",
                image: "/imgpost2.png",
                content: "Before starting any design project, take time to understand your audience. Explore their needs, behaviors, goals, and challenges to create solutions that truly make a difference."
            },
            {
                title: "Build a Clear Structure",
                subTitle: "Organize information effectively",
                headindSubTitle: "Make navigation effortless",
                image: "/imgpost3.png",
                content: "A clear structure helps users find what they need without confusion. Use meaningful sections, consistent layouts, and intuitive navigation to improve the overall experience."
            },
            {
                title: "Focus on Visual Design",
                subTitle: "Create a consistent visual language",
                headindSubTitle: "Every detail matters",
                image: "/imgpost4.png",
                content: "Colors, typography, spacing, and images all contribute to the user's perception of a product. Consistency across these elements creates a professional and memorable interface."
            },
            {
                title: "Test and Improve",
                subTitle: "Learn from real user feedback",
                headindSubTitle: "Design is an ongoing process",
                image: "/imgpost5.png",
                content: "Testing your designs with real users helps reveal usability issues and unexpected challenges. Collect feedback, analyze the results, and make improvements based on what you learn."
            },
            {
                title: "Conclusion",
                subTitle: "Turn good ideas into great experiences",
                headindSubTitle: "Keep the user at the center",
                image: "/imgpost6.png",
                content: "Successful UX design requires research, creativity, and continuous improvement. By keeping users at the center of every decision, you can build products that are both useful and enjoyable."
            }
        ]
    },
    {
        id: 22,
        title: "UX review presentations",
        author: "Olivia Rhye • ",
        description: "How do you create compelling presentations that wow your colleagues and impress your managers?   Lorem ipsum dolor sit amet consectetur adipisicing elit. Et enim ea impedit inventore recusandae exercitationem quaerat voluptatibus iusto veniam explicabo aspernatur natus eaque corporis autem expedita voluptate, sunt accusamus assumenda .  Lorem ipsum dolor sit amet consectetur adipisicing elit. Et enim ea impedit inventore recusandae exercitationem quaerat voluptatibus iusto veniam explicabo aspernatur natus eaque corporis autem expedita voluptate, sunt accusamus assumenda",
        image: "/imgpost1.png",
        date: "1 Jan 2023",

        categories: [
            {
                name: "Design",
                color: "text-[#6941C6]",
                bgColor: "bg-[#F9F5FF]",
            },
            {
                name: "Research",
                color: "text-[#3538CD]",
                bgColor: "bg-[#EEF4FF]",
            },
            {
                name: "Presentation",
                color: "text-[#C11574]",
                bgColor: "bg-[#FDF2FA]",
            },
        ],

        sections: [
            {
                title: "Introduction",
                subTitle: "The importance of great UX design",
                headindSubTitle: "Creating experiences users love",
                image: "/imgpost7.png",
                content: "Great user experience design goes beyond creating beautiful interfaces. It focuses on understanding users, solving their problems, and making every interaction simple and meaningful."
            },
            {
                title: "Understand Your Audience",
                subTitle: "Know who you are designing for",
                headindSubTitle: "Research is the foundation",
                image: "/imgpost2.png",
                content: "Before starting any design project, take time to understand your audience. Explore their needs, behaviors, goals, and challenges to create solutions that truly make a difference."
            },
            {
                title: "Build a Clear Structure",
                subTitle: "Organize information effectively",
                headindSubTitle: "Make navigation effortless",
                image: "/imgpost3.png",
                content: "A clear structure helps users find what they need without confusion. Use meaningful sections, consistent layouts, and intuitive navigation to improve the overall experience."
            },
            {
                title: "Focus on Visual Design",
                subTitle: "Create a consistent visual language",
                headindSubTitle: "Every detail matters",
                image: "/imgpost4.png",
                content: "Colors, typography, spacing, and images all contribute to the user's perception of a product. Consistency across these elements creates a professional and memorable interface."
            },
            {
                title: "Test and Improve",
                subTitle: "Learn from real user feedback",
                headindSubTitle: "Design is an ongoing process",
                image: "/imgpost5.png",
                content: "Testing your designs with real users helps reveal usability issues and unexpected challenges. Collect feedback, analyze the results, and make improvements based on what you learn."
            },
            {
                title: "Conclusion",
                subTitle: "Turn good ideas into great experiences",
                headindSubTitle: "Keep the user at the center",
                image: "/imgpost6.png",
                content: "Successful UX design requires research, creativity, and continuous improvement. By keeping users at the center of every decision, you can build products that are both useful and enjoyable."
            }
        ]
    },

];