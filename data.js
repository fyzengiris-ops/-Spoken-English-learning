// Personal learning records. Add new entries by stable ID; append examples on recurrence.
window.ENGLISH_DATA = {
  "version": 1,
  "modules": [
    {
      "id": "phonetics",
      "name": "音标与单词发音",
      "en": "Phonetics",
      "icon": "◉",
      "unit": "条",
      "rule": "按需学习。主动询问单词读音时，记录音标、重音与发音要点，并关联单词库。不预填未学习的发音。"
    },
    {
      "id": "words",
      "name": "单词",
      "en": "Vocabulary",
      "icon": "Aa",
      "unit": "个",
      "rule": "不会表达、用错或主动询问的词才收录。记录词性、词义、语境、用法与易错点；同词追加新义项，不重复创建。"
    },
    {
      "id": "phrases",
      "name": "固定短语与搭配",
      "en": "Phrases & Collocations",
      "icon": "↔",
      "unit": "条",
      "rule": "遇到不会使用或用错的搭配、主动学习的短语才收录。记录结构、意义、例句和错误对比。"
    },
    {
      "id": "grammar",
      "name": "语法",
      "en": "Grammar",
      "icon": "§",
      "unit": "个",
      "rule": "实际练习中讲解或纠正的语法才收录。按知识点归档，后续追加用法、例句和个人易错点。"
    },
    {
      "id": "speech",
      "name": "连读与语流发音",
      "en": "Connected Speech",
      "icon": "≈",
      "unit": "个",
      "rule": "句子表达正确后，主动标注可能的连读和重音；按可复用技巧归档。读法随口音、语速与强调意图变化。"
    }
  ],
  "sessions": [
    {
      "id": "2026-12-27",
      "date": "2026-12-27",
      "title": "第一次 · 从中文到独立表达",
      "summary": "自主翻译 → 理解纠错 → 多元表达 → 知识迁移。完成三道题；不再追加第四题。发音部分为本次整理时补充的跟读参考，未实际跟读。",
      "questions": [
        {
          "id": "q1",
          "cn": "我平时工作很忙，所以周末喜欢做一些自己真正感兴趣的事情。",
          "attempts": [
            "On weekends, I like do somthing with 我真正感兴趣的事情, because my works are very busy.",
            "I'm very busy with my work, so on weekends, I enjoy doing something that I'm really interested in."
          ],
          "final": "I'm very busy with work, so on weekends, I enjoy doing things that I'm really interested in.",
          "alternatives": [
            "I'm very busy with work, so on weekends, I like doing things I really enjoy.",
            "I'm very busy with work, so I like to spend my weekends on my hobbies."
          ],
          "note": "从 because 改用 so；用定语从句修饰 things。something 也可以使用，things 更适合描述一般习惯。",
          "linking": [
            "busy with work：无需人为加停顿；work 与 so 可在意群边界自然停顿。",
            "interested in：interested 的末尾辅音 d 与 in 的开头元音衔接。"
          ],
          "stress": "I'm very BUSY with WORK, so on WEEKENDS, I enjoy doing things that I'm really INTERESTED in."
        },
        {
          "id": "q2",
          "cn": "我喜欢和那些能够给我带来新想法的人聊天。",
          "attempts": [
            "I enjoy talking about with people that they can make me product some new idea.",
            "I enjoy talk with people who can inspire me."
          ],
          "final": "I enjoy talking with people who can give me new ideas.",
          "alternatives": [
            "I enjoy talking with people who can inspire me.",
            "I enjoy talking to people who help me come up with new ideas."
          ],
          "note": "who 已经是从句主语，不再加 they；enjoy 后接 doing。inspire 是启发的简化表达。",
          "linking": [
            "come up（替代表达）：come 的末尾辅音 m 与 up 的开头元音衔接。"
          ],
          "stress": "I enjoy TALKING with PEOPLE who can give me NEW IDEAS."
        },
        {
          "id": "q3",
          "cn": "我希望找到一份能够让我不断学习和成长的工作。",
          "attempts": [
            "I hope found a job that it can make me to learn and grow up.",
            "I hope to find a job that can make me keep learning and grow."
          ],
          "final": "I hope to find a job that allows me to keep learning and growing.",
          "alternatives": [
            "I hope to find a job that helps me learn and grow.",
            "I want a job where I can keep learning and growing."
          ],
          "note": "hope to find；that 作主语；allow sb. to do 比 make 更贴近提供机会；keep 后两个动词形式保持并列。",
          "linking": [
            "find a：find 的末尾辅音 d 与 a 的元音自然衔接。",
            "learning and：learning 的末尾鼻音与 and 的开头元音自然衔接；不额外添加 g 音。"
          ],
          "stress": "I hope to FIND a JOB that allows me to keep LEARNING and GROWING."
        }
      ]
    }
  ],
  "entries": [
    {
      "id": "w-really",
      "module": "words",
      "title": "really",
      "meaning": "副词 · 真正地；确实",
      "rule": "修饰形容词或动词，表达程度或强调。",
      "examples": [
        "I'm really interested in it."
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q1"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1"
          ]
        }
      ],
      "relatedIds": []
    },
    {
      "id": "w-enjoy",
      "module": "words",
      "title": "enjoy",
      "meaning": "动词 · 喜欢；享受",
      "rule": "enjoy 后接名词或动名词，不直接接动词原形。",
      "examples": [
        "I enjoy talking with people."
      ],
      "wrong": "I enjoy talk with people.",
      "source": "2026-12-27",
      "questions": [
        "q1",
        "q2"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1",
            "q2"
          ]
        }
      ],
      "relatedIds": [
        "p-enjoy",
        "g-nonfinite"
      ]
    },
    {
      "id": "w-inspire",
      "module": "words",
      "title": "inspire",
      "meaning": "动词 · 启发；激励",
      "rule": "inspire someone；inspire someone to do something。",
      "examples": [
        "I enjoy talking with people who can inspire me."
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q2"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q2"
          ]
        }
      ],
      "relatedIds": []
    },
    {
      "id": "w-produce",
      "module": "words",
      "title": "produce",
      "meaning": "动词 · 生产；产生",
      "rule": "product 是名词（产品）；produce 是动词。表达想出点子时 come up with ideas 更自然。",
      "examples": [
        "These discussions can produce new ideas."
      ],
      "wrong": "make me product some new idea",
      "source": "2026-12-27",
      "questions": [
        "q2"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q2"
          ]
        }
      ],
      "relatedIds": [
        "w-product",
        "p-ideas",
        "p-give"
      ]
    },
    {
      "id": "w-product",
      "module": "words",
      "title": "product",
      "meaning": "名词 · 产品；产物",
      "rule": "不能用作 produce 的动词形式。",
      "examples": [
        "This is a new product."
      ],
      "wrong": "product 用作动词表示产生",
      "source": "2026-12-27",
      "questions": [
        "q2"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q2"
          ]
        }
      ],
      "relatedIds": [
        "w-produce",
        "p-ideas",
        "p-give"
      ]
    },
    {
      "id": "w-grow",
      "module": "words",
      "title": "grow",
      "meaning": "动词 · 成长；发展",
      "rule": "grow up 通常指长大成人；职业和个人能力发展可直接使用 grow。",
      "examples": [
        "I want to learn and grow."
      ],
      "wrong": "grow up（用于表达职业成长）",
      "source": "2026-12-27",
      "questions": [
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "p-keep",
        "g-parallel"
      ]
    },
    {
      "id": "w-allow",
      "module": "words",
      "title": "allow",
      "meaning": "动词 · 允许；使……有机会",
      "rule": "allow someone to do something。与 make 相比更强调机会或许可。",
      "examples": [
        "A job that allows me to grow."
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "p-allow",
        "g-relative"
      ]
    },
    {
      "id": "w-work",
      "module": "words",
      "title": "work",
      "meaning": "名词 · 工作（通常不可数）",
      "rule": "表示日常工作时通常不用复数 works；works 可在其他语境表示作品等。",
      "examples": [
        "I'm very busy with work."
      ],
      "wrong": "my works are very busy",
      "source": "2026-12-27",
      "questions": [
        "q1"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1"
          ]
        }
      ],
      "relatedIds": [
        "p-busy",
        "g-count"
      ]
    },
    {
      "id": "w-improve",
      "module": "words",
      "title": "improve",
      "meaning": "动词 · 提升；改进",
      "rule": "可以表示能力或状况的改善。",
      "examples": [
        "I want to improve my English."
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q3"
          ]
        }
      ],
      "relatedIds": []
    },
    {
      "id": "w-find",
      "module": "words",
      "title": "find",
      "meaning": "动词 · 找到",
      "rule": "过去式、过去分词为 found；hope to 后使用动词原形 find。",
      "examples": [
        "I hope to find a job."
      ],
      "wrong": "I hope found a job.",
      "source": "2026-12-27",
      "questions": [
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "p-hope",
        "s-link"
      ]
    },
    {
      "id": "w-something",
      "module": "words",
      "title": "something",
      "meaning": "代词 · 某事；某物",
      "rule": "拼写为 something；描述多种日常活动也可使用 things。",
      "examples": [
        "I like doing something I'm interested in."
      ],
      "wrong": "somthing",
      "source": "2026-12-27",
      "questions": [
        "q1"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1"
          ]
        }
      ],
      "relatedIds": []
    },
    {
      "id": "p-interest",
      "module": "phrases",
      "title": "be interested in",
      "meaning": "对……感兴趣",
      "rule": "be interested in + 名词 / doing。",
      "examples": [
        "I'm really interested in learning English."
      ],
      "wrong": "interested with",
      "source": "2026-12-27",
      "questions": [
        "q1"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1"
          ]
        }
      ],
      "relatedIds": [
        "g-relative",
        "s-link"
      ]
    },
    {
      "id": "p-busy",
      "module": "phrases",
      "title": "be busy with",
      "meaning": "忙于……",
      "rule": "be busy with + 名词；强调人忙于某事。",
      "examples": [
        "I'm very busy with work."
      ],
      "wrong": "my works are very busy",
      "source": "2026-12-27",
      "questions": [
        "q1"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1"
          ]
        }
      ],
      "relatedIds": [
        "w-work",
        "g-count"
      ]
    },
    {
      "id": "p-like",
      "module": "phrases",
      "title": "like doing / like to do",
      "meaning": "喜欢做……",
      "rule": "两种形式均可使用；不能直接接动词原形。",
      "examples": [
        "I like doing things I enjoy.",
        "I like to spend my weekends on my hobbies."
      ],
      "wrong": "I like do something.",
      "source": "2026-12-27",
      "questions": [
        "q1"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1"
          ]
        }
      ],
      "relatedIds": []
    },
    {
      "id": "p-enjoy",
      "module": "phrases",
      "title": "enjoy doing",
      "meaning": "喜欢做……",
      "rule": "enjoy + 动名词（doing）。",
      "examples": [
        "I enjoy talking with people."
      ],
      "wrong": "I enjoy talk with people.",
      "source": "2026-12-27",
      "questions": [
        "q1",
        "q2"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1",
            "q2"
          ]
        }
      ],
      "relatedIds": [
        "w-enjoy",
        "g-nonfinite"
      ]
    },
    {
      "id": "p-talk",
      "module": "phrases",
      "title": "talk with / to someone",
      "meaning": "和某人交谈",
      "rule": "talk with/to + 人；talk about + 话题。",
      "examples": [
        "I enjoy talking with people.",
        "We talk about work."
      ],
      "wrong": "talking about with people",
      "source": "2026-12-27",
      "questions": [
        "q2"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q2"
          ]
        }
      ],
      "relatedIds": []
    },
    {
      "id": "p-ideas",
      "module": "phrases",
      "title": "come up with",
      "meaning": "想出；提出",
      "rule": "come up with + 想法或方案。",
      "examples": [
        "They help me come up with new ideas."
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q2"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q2"
          ]
        }
      ],
      "relatedIds": [
        "w-product",
        "w-produce",
        "p-give"
      ]
    },
    {
      "id": "p-give",
      "module": "phrases",
      "title": "give someone new ideas",
      "meaning": "给某人带来新想法",
      "rule": "give + 人 + 物；ideas 表示多个想法。",
      "examples": [
        "People who can give me new ideas."
      ],
      "wrong": "make me product some new idea",
      "source": "2026-12-27",
      "questions": [
        "q2"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q2"
          ]
        }
      ],
      "relatedIds": [
        "w-product",
        "w-produce",
        "p-ideas"
      ]
    },
    {
      "id": "p-hope",
      "module": "phrases",
      "title": "hope to do",
      "meaning": "希望做……",
      "rule": "hope to + 动词原形；也可用 hope + 从句。",
      "examples": [
        "I hope to find a job.",
        "I hope I can find a job."
      ],
      "wrong": "I hope found a job.",
      "source": "2026-12-27",
      "questions": [
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "w-find",
        "s-link"
      ]
    },
    {
      "id": "p-keep",
      "module": "phrases",
      "title": "keep doing",
      "meaning": "持续做……",
      "rule": "keep + doing；并列动作可共享 keep。",
      "examples": [
        "Keep learning and growing."
      ],
      "wrong": "keep learning and grow（若两者均强调持续）",
      "source": "2026-12-27",
      "questions": [
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "w-grow",
        "g-parallel"
      ]
    },
    {
      "id": "p-allow",
      "module": "phrases",
      "title": "allow someone to do",
      "meaning": "允许某人做；让某人有机会做",
      "rule": "allow + 人 + to do。",
      "examples": [
        "A job that allows me to keep learning."
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "w-allow",
        "g-relative",
        "p-make",
        "p-help",
        "p-let",
        "g-nonfinite"
      ]
    },
    {
      "id": "p-make",
      "module": "phrases",
      "title": "make someone do",
      "meaning": "使某人做……",
      "rule": "主动语态中 make + 人 + 动词原形，不加 to。语义可能带有迫使意味。",
      "examples": [
        "It makes me learn."
      ],
      "wrong": "make me to learn",
      "source": "2026-12-27",
      "questions": [
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "p-help",
        "p-let",
        "p-allow",
        "g-nonfinite"
      ]
    },
    {
      "id": "p-help",
      "module": "phrases",
      "title": "help someone (to) do",
      "meaning": "帮助某人做……",
      "rule": "help + 人 + do 或 to do，均正确。",
      "examples": [
        "A job that helps me learn and grow."
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "p-make",
        "p-let",
        "p-allow",
        "g-nonfinite"
      ]
    },
    {
      "id": "p-let",
      "module": "phrases",
      "title": "let someone do",
      "meaning": "让某人做……",
      "rule": "let + 人 + 动词原形，不加 to。",
      "examples": [
        "It lets me learn."
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "p-make",
        "p-help",
        "p-allow",
        "g-nonfinite"
      ]
    },
    {
      "id": "p-spend",
      "module": "phrases",
      "title": "spend time on something",
      "meaning": "把时间花在……上",
      "rule": "spend + 时间 + on + 名词；也可以 spend time doing。",
      "examples": [
        "I like to spend my weekends on my hobbies."
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q1"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1"
          ]
        }
      ],
      "relatedIds": []
    },
    {
      "id": "g-relative",
      "module": "grammar",
      "title": "定语从句",
      "meaning": "修饰名词或代词",
      "rule": "主语关系词：who/that 替代原从句主语，不能省略，不重复代词。宾语关系词：限制性定语从句中，that/who 等作宾语时通常可省略（介词前置等情况除外）。",
      "examples": [
        "people who can inspire me",
        "a job that allows me to grow",
        "things (that) I'm really interested in"
      ],
      "wrong": "people that they can… / a job that it can…",
      "source": "2026-12-27",
      "questions": [
        "q1",
        "q2",
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1",
            "q2",
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "w-allow",
        "p-allow",
        "p-interest",
        "s-link"
      ]
    },
    {
      "id": "g-nonfinite",
      "module": "grammar",
      "title": "非谓语动词 · 动词补足结构",
      "meaning": "to do 与 doing、动词原形的选择",
      "rule": "like + doing/to do；enjoy/keep + doing；hope + to do；make/let + 人 + do；allow + 人 + to do；help + 人 + (to) do。具体由前面的动词决定。",
      "examples": [
        "I enjoy talking.",
        "I hope to find a job.",
        "A job that allows me to learn."
      ],
      "wrong": "enjoy talk / hope found / make me to learn",
      "source": "2026-12-27",
      "questions": [
        "q1",
        "q2",
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1",
            "q2",
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "w-enjoy",
        "p-enjoy",
        "p-make",
        "p-help",
        "p-let",
        "p-allow"
      ]
    },
    {
      "id": "g-count",
      "module": "grammar",
      "title": "可数与不可数名词",
      "meaning": "名词数量与形式",
      "rule": "work 表工作通常不可数；idea 是可数名词，多个想法用 ideas。",
      "examples": [
        "I'm busy with work.",
        "They give me new ideas."
      ],
      "wrong": "my works / some new idea（表达多个想法时）",
      "source": "2026-12-27",
      "questions": [
        "q1",
        "q2"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1",
            "q2"
          ]
        }
      ],
      "relatedIds": [
        "w-work",
        "p-busy"
      ]
    },
    {
      "id": "g-parallel",
      "module": "grammar",
      "title": "并列结构",
      "meaning": "并列成分保持语法与语义一致",
      "rule": "若 keep 同时修饰两个动作，则使用两个动名词；help me learn and grow 则两个原形并列。",
      "examples": [
        "keep learning and growing",
        "help me learn and grow"
      ],
      "wrong": "keep learning and grow（若意为持续学习和持续成长）",
      "source": "2026-12-27",
      "questions": [
        "q3"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "w-grow",
        "p-keep"
      ]
    },
    {
      "id": "g-cause",
      "module": "grammar",
      "title": "因果连接 · because / so",
      "meaning": "表达原因和结果",
      "rule": "because 引出原因；so 引出结果。可以改变前后顺序，不必逐字翻译。",
      "examples": [
        "I'm busy with work, so I enjoy my weekends.",
        "I enjoy my weekends because I'm busy with work."
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q1"
      ],
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1"
          ]
        }
      ],
      "relatedIds": []
    },
    {
      "id": "s-link",
      "module": "speech",
      "title": "辅音 + 元音连读",
      "meaning": "相邻单词自然衔接",
      "rule": "前词末尾辅音接后词开头元音，不在词界刻意停顿，不添加额外音。实际连读受语速和意群影响。",
      "examples": [
        "find‿a job",
        "interested‿in",
        "come‿up",
        "learning‿and"
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q1",
        "q2",
        "q3"
      ],
      "status": "待跟读",
      "note": "find a 在学习机制中已示范；其他例子为整理时补充，尚未进行实际跟读。",
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q1",
            "q2",
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "w-find",
        "p-hope",
        "p-interest",
        "g-relative",
        "s-stress"
      ]
    },
    {
      "id": "s-stress",
      "module": "speech",
      "title": "句子重音 · 信息词",
      "meaning": "突出句子的关键信息",
      "rule": "中性语境中实义词通常相对突出；功能词通常较轻。主要重音随信息焦点变化。大写为一种示范，不要求每个大写词同等重读。",
      "examples": [
        "I hope to FIND a JOB that allows me to keep LEARNING and GROWING.",
        "I enjoy TALKING with PEOPLE who can give me NEW IDEAS."
      ],
      "wrong": "",
      "source": "2026-12-27",
      "questions": [
        "q2",
        "q3"
      ],
      "status": "待跟读",
      "note": "本次整理时补充的发音建议，未验证实际发音。",
      "sources": [
        {
          "sessionId": "2026-12-27",
          "questions": [
            "q2",
            "q3"
          ]
        }
      ],
      "relatedIds": [
        "s-link"
      ]
    }
  ]
};
