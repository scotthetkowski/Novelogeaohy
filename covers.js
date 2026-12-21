// Only include artwork traced to the first edition in the specified format.
const bookCovers = {
  "Alfred Bester::An Alfred Bester Omnibus": [
    {
      "file": "alfred-bester-an-alfred-bester-omnibus-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1967,
      "source": "https://sf-encyclopedia.com/gallery.php?id=Bester-Omnibus.jpg"
    }
  ],
  "Alfred Bester::Golem100": [
    {
      "file": "alfred-bester-golem100-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1980,
      "source": "https://en.wikipedia.org/wiki/Golem100"
    },
    {
      "file": "alfred-bester-golem100-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1981,
      "source": "https://bearalley.blogspot.com/2011/08/alfred-bester-cover-gallery.html"
    }
  ],
  "Alfred Bester::Psychoshop": [
    {
      "file": "alfred-bester-psychoshop-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1998,
      "source": "https://en.wikipedia.org/wiki/Psychoshop"
    }
  ],
  "Alfred Bester::Redemolished": [
    {
      "file": "alfred-bester-redemolished-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2000,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?27664"
    }
  ],
  "Alfred Bester::Star Light, Star Bright: The Great Short Fiction of Alfred Bester, Volume II": [
    {
      "file": "alfred-bester-star-light-star-bright-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1976,
      "source": "https://sf-encyclopedia.com/gallery.php?id=Bester-StarLight.jpg"
    },
    {
      "file": "alfred-bester-star-light-star-bright-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1979,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?167581"
    }
  ],
  "Alfred Bester::Starburst": [
    {
      "file": "alfred-bester-starburst-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1958,
      "source": "https://en.wikipedia.org/wiki/Starburst_(Alfred_Bester)"
    }
  ],
  "Alfred Bester::Tender Loving Rage": [
    {
      "file": "alfred-bester-tender-loving-rage-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1991,
      "source": "https://en.wikipedia.org/wiki/Tender_Loving_Rage"
    }
  ],
  "Alfred Bester::The Computer Connection": [
    {
      "file": "alfred-bester-the-computer-connection-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1975,
      "source": "https://en.wikipedia.org/wiki/The_Computer_Connection"
    },
    {
      "file": "alfred-bester-the-computer-connection-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1976,
      "source": "https://archive.org/details/computerconnecti0000best"
    }
  ],
  "Alfred Bester::The Dark Side of the Earth": [
    {
      "file": "alfred-bester-the-dark-side-of-the-earth-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1964,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?161031"
    }
  ],
  "Alfred Bester::The Deceivers": [
    {
      "file": "alfred-bester-the-deceivers-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1981,
      "source": "https://en.wikipedia.org/wiki/The_Deceivers_(Bester_novel)"
    },
    {
      "file": "alfred-bester-the-deceivers-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1984,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?38213"
    }
  ],
  "Alfred Bester::The Demolished Man": [
    {
      "file": "alfred-bester-the-demolished-man-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1953,
      "source": "https://en.wikipedia.org/wiki/The_Demolished_Man"
    },
    {
      "file": "alfred-bester-the-demolished-man-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1954,
      "source": "https://www.jwkbooks.com/pages/books/30347/alfred-bester/the-demolished-man"
    }
  ],
  "Alfred Bester::The Life and Death of a Satellite": [
    {
      "file": "alfred-bester-the-life-and-death-of-a-satellite-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1966,
      "source": "https://www.isfdb.org/wiki/images/a/af/THLFNDDTHF1966.jpg"
    }
  ],
  "Alfred Bester::The Light Fantastic: The Great Short Fiction of Alfred Bester, Volume I": [
    {
      "file": "alfred-bester-the-light-fantastic-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1976,
      "source": "https://sf-encyclopedia.com/gallery.php?id=Bester-LightFant.jpg"
    },
    {
      "file": "alfred-bester-the-light-fantastic-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1979,
      "source": "https://www.isfdb.org/wiki/images/1/1b/THLGHTFNTS1979.jpg"
    }
  ],
  "Alfred Bester::Tiger! Tiger!": [
    {
      "file": "alfred-bester-tiger-tiger-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1956,
      "source": "https://www.the-saleroom.com/en-gb/auction-catalogues/david-lay-f-r-i-c-s/catalogue-id-srdavid10175/lot-e358e1db-10fa-43c6-b3c6-af900114f818"
    },
    {
      "file": "alfred-bester-tiger-tiger-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1957,
      "source": "https://sf-encyclopedia.com/gallery.php?id=Bester-Stars.jpg",
      "detail": "The Stars My Destination (revised US title)"
    }
  ],
  "Alfred Bester::Virtual Unrealities: The Short Fiction of Alfred Bester": [
    {
      "file": "alfred-bester-virtual-unrealities-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1997,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?53392"
    }
  ],
  "Alfred Bester::Who He?": [
    {
      "file": "alfred-bester-who-he-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1953,
      "source": "https://www.gfwilkinsonbooks.com/product/5476/Who-He"
    },
    {
      "file": "alfred-bester-who-he-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1956,
      "source": "https://mysteryfile.com/blog/?p=91567",
      "detail": "The Rat Race (retitled US paperback)"
    }
  ],
  "Arthur Hailey::Airport": [
    {
      "file": "arthur-hailey-airport-hardcover.jpg",
      "format": "hardcover",
      "year": 1968,
      "source": "https://en.wikipedia.org/wiki/Airport_(Hailey_novel)",
      "label": "Hardcover"
    },
    {
      "file": "arthur-hailey-airport-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1969,
      "source": "https://www.abebooks.co.uk/first-edition/Airport-Hailey-Arthur-Bantam-Books-Canada/32526371776/bd"
    }
  ],
  "Arthur Hailey::Detective": [
    {
      "file": "arthur-hailey-detective-hardcover.jpg",
      "format": "hardcover",
      "year": 1997,
      "source": "https://en.wikipedia.org/wiki/Detective_(novel)",
      "label": "Hardcover"
    },
    {
      "file": "arthur-hailey-detective-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1998,
      "source": "https://www.abebooks.com/9780425163864/plp"
    }
  ],
  "Arthur Hailey::In High Places": [
    {
      "file": "arthur-hailey-in-high-places-hardcover.jpg",
      "format": "hardcover",
      "year": 1962,
      "source": "https://en.wikipedia.org/wiki/In_High_Places_(Hailey_novel)",
      "label": "Hardcover"
    },
    {
      "file": "arthur-hailey-in-high-places-paperback.jpg",
      "format": "paperback",
      "year": 1962,
      "source": "https://www.ebay.com/itm/397681797946",
      "label": "Mass Market"
    }
  ],
  "Arthur Hailey::Hotel": [
    {
      "file": "arthur-hailey-hotel-hardcover.jpg",
      "format": "hardcover",
      "year": 1965,
      "source": "https://en.wikipedia.org/wiki/Hotel_(Hailey_novel)",
      "label": "Hardcover"
    },
    {
      "file": "arthur-hailey-hotel-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1966,
      "source": "https://openlibrary.org/books/OL24209847M/Hotel"
    }
  ],
  "Arthur Hailey::Overload": [
    {
      "file": "arthur-hailey-overload-hardcover.jpg",
      "format": "hardcover",
      "year": 1979,
      "source": "https://en.wikipedia.org/wiki/Overload_(novel)",
      "label": "Hardcover"
    },
    {
      "file": "arthur-hailey-overload-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1980,
      "source": "https://www.abebooks.com/9780553130285/plp"
    }
  ],
  "Arthur Hailey::Strong Medicine": [
    {
      "file": "arthur-hailey-strong-medicine-hardcover.jpg",
      "format": "hardcover",
      "year": 1984,
      "source": "https://en.wikipedia.org/wiki/Strong_Medicine_(novel)",
      "label": "Hardcover"
    },
    {
      "file": "arthur-hailey-strong-medicine-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1985,
      "source": "https://www.abebooks.com/9780330288792/plp"
    }
  ],
  "Arthur Hailey::The Evening News": [
    {
      "file": "arthur-hailey-the-evening-news-hardcover.jpg",
      "format": "hardcover",
      "year": 1990,
      "source": "https://www.abebooks.co.uk/Evening-News-Hailey-Arthur-Doubleday/32370554435/bd",
      "label": "Hardcover"
    },
    {
      "file": "arthur-hailey-the-evening-news-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1991,
      "source": "https://www.abebooks.com/9780440208512/plp"
    }
  ],
  "Arthur Hailey::The Final Diagnosis": [
    {
      "file": "arthur-hailey-the-final-diagnosis-hardcover.jpg",
      "format": "hardcover",
      "year": 1959,
      "source": "https://www.abebooks.co.uk/first-edition/Final-Diagnosis-HAILEY-Arthur-Doubleday/30308675979/bd",
      "label": "Hardcover"
    },
    {
      "file": "arthur-hailey-the-final-diagnosis-paperback.jpg",
      "format": "paperback",
      "year": 1960,
      "source": "https://www.biblio.com/booksearch/author/hailey-arthur/title/the-final-diagnosis",
      "label": "Mass Market"
    }
  ],
  "Arthur Hailey::The Moneychangers": [
    {
      "file": "arthur-hailey-the-moneychangers-hardcover.jpg",
      "format": "hardcover",
      "year": 1975,
      "source": "https://en.wikipedia.org/wiki/The_Moneychangers",
      "label": "Hardcover"
    },
    {
      "file": "arthur-hailey-the-moneychangers-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1976,
      "source": "https://www.abebooks.com/9780553023008/plp"
    }
  ],
  "Arthur Hailey::Wheels": [
    {
      "file": "arthur-hailey-wheels-hardcover.jpg",
      "format": "hardcover",
      "year": 1971,
      "source": "https://en.wikipedia.org/wiki/Wheels_(novel)",
      "label": "Hardcover"
    },
    {
      "file": "arthur-hailey-wheels-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1973,
      "source": "https://openlibrary.org/search?q=Wheels+Arthur+Hailey+Bantam+1973"
    }
  ],
  "Arthur Herzog III::Aries Rising": [
    {
      "file": "arthur-herzog-iii-aries-rising-hardcover.jpg",
      "format": "hardcover",
      "year": 1980,
      "source": "https://openlibrary.org/isbn/9780399900884",
      "label": "Hardcover"
    },
    {
      "file": "arthur-herzog-iii-aries-rising-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1982,
      "source": "https://www.abebooks.com/9780330267810/plp"
    }
  ],
  "Arthur Herzog III::Earthsound": [
    {
      "file": "arthur-herzog-iii-earthsound-hardcover.jpg",
      "format": "hardcover",
      "year": 1975,
      "source": "https://www.abebooks.com/first-edition/Earthsound-Arthur-Herzog-Simon-Schuster/31475575393/bd",
      "label": "Hardcover"
    },
    {
      "file": "arthur-herzog-iii-earthsound-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1976,
      "source": "https://www.abebooks.com/9780451072550/plp"
    }
  ],
  "Arthur Herzog III::Glad to Be Here": [
    {
      "file": "arthur-herzog-iii-glad-to-be-here-hardcover.jpg",
      "format": "hardcover",
      "year": 1979,
      "source": "https://openlibrary.org/isbn/9780690018189",
      "label": "Hardcover"
    },
    {
      "file": "arthur-herzog-iii-glad-to-be-here-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2003,
      "source": "https://www.abebooks.com/9780595268733/plp"
    }
  ],
  "Arthur Herzog III::Heat": [
    {
      "file": "arthur-herzog-iii-heat-hardcover.jpg",
      "format": "hardcover",
      "year": 1977,
      "source": "https://www.abebooks.com/first-edition/Heat-Arthur-Herzog-Simon-Schuster/31242192019/bd",
      "label": "Hardcover"
    },
    {
      "file": "arthur-herzog-iii-heat-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1978,
      "source": "https://www.abebooks.com/9780451081153/plp"
    }
  ],
  "Arthur Herzog III::Icetopia": [
    {
      "file": "arthur-herzog-iii-icetopia-paperback.jpg",
      "format": "paperback",
      "year": 2004,
      "source": "https://www.iuniverse.com/en/bookstore/bookdetails/125682-icetopia",
      "label": "Trade"
    }
  ],
  "Arthur Herzog III::Imortalon": [
    {
      "file": "arthur-herzog-iii-imortalon-paperback.jpg",
      "format": "paperback",
      "year": 2004,
      "source": "https://www.iuniverse.com/en/bookstore/bookdetails/125680-imortalon",
      "label": "Trade"
    }
  ],
  "Arthur Herzog III::IQ 83": [
    {
      "file": "arthur-herzog-iii-iq-83-hardcover.jpg",
      "format": "hardcover",
      "year": 1978,
      "source": "https://openlibrary.org/isbn/9780671229061",
      "label": "Hardcover"
    },
    {
      "file": "arthur-herzog-iii-iq-83-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1980,
      "source": "https://www.abebooks.com/9780425044333/plp"
    }
  ],
  "Arthur Herzog III::L*S*I*T*T": [
    {
      "file": "arthur-herzog-iii-l-s-i-t-t-hardcover.jpg",
      "format": "hardcover",
      "year": 1983,
      "source": "https://www.abebooks.com/9780877954705/LSITT-Herzog-Arthur-9780877959/plp",
      "label": "Hardcover"
    },
    {
      "file": "arthur-herzog-iii-l-s-i-t-t-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1987,
      "source": "https://www.abebooks.com/9780425105031/plp"
    }
  ],
  "Arthur Herzog III::Make Us Happy": [
    {
      "file": "arthur-herzog-iii-make-us-happy-hardcover.jpg",
      "format": "hardcover",
      "year": 1978,
      "source": "https://openlibrary.org/books/OL4718037M",
      "label": "Hardcover"
    },
    {
      "file": "arthur-herzog-iii-make-us-happy-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2003,
      "source": "https://www.abebooks.com/9780595268627/plp"
    }
  ],
  "Arthur Herzog III::Orca": [
    {
      "file": "arthur-herzog-iii-orca-paperback.jpg",
      "format": "paperback",
      "year": 1977,
      "source": "https://sf-encyclopedia.com/entry/herzog_arthur",
      "label": "Mass Market"
    }
  ],
  "Arthur Herzog III::Polar Swap": [
    {
      "file": "arthur-herzog-iii-polar-swap-paperback.jpg",
      "format": "paperback",
      "year": 2008,
      "source": "https://www.waterstones.com/book/9781440108280",
      "label": "Trade"
    }
  ],
  "Arthur Herzog III::The Craving": [
    {
      "file": "arthur-herzog-iii-the-craving-paperback.jpg",
      "format": "paperback",
      "year": 1982,
      "source": "https://openlibrary.org/isbn/9780440110149",
      "label": "Mass Market"
    }
  ],
  "Arthur Herzog III::The Swarm": [
    {
      "file": "arthur-herzog-iii-the-swarm-hardcover.jpg",
      "format": "hardcover",
      "year": 1974,
      "source": "https://openlibrary.org/isbn/9780671217099",
      "label": "Hardcover"
    },
    {
      "file": "arthur-herzog-iii-the-swarm-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1975,
      "source": "https://www.abebooks.com/9780451063510/plp"
    }
  ],
  "Arthur Herzog III::The Town That Moved to Mexico": [
    {
      "file": "arthur-herzog-iii-the-town-that-moved-to-mexico-paperback.jpg",
      "format": "paperback",
      "year": 2004,
      "source": "https://openlibrary.org/isbn/9780595309542",
      "label": "Trade"
    }
  ],
  "Arthur Herzog III::The Village Buyers": [
    {
      "file": "arthur-herzog-iii-the-village-buyers-paperback.jpg",
      "format": "paperback",
      "year": 2003,
      "source": "https://www.iuniverse.com/en/bookstore/bookdetails/110601-The-Village-Buyers",
      "label": "Trade"
    }
  ],
  "Frank Herbert::A Game of Authors": [
    {
      "file": "frank-herbert-a-game-of-authors-paperback.jpg",
      "format": "paperback",
      "year": 2013,
      "source": "https://www.isfdb.org/cgi-bin/title.cgi?1986506",
      "label": "Trade"
    }
  ],
  "Frank Herbert::A Thorn in the Bush": [
    {
      "file": "frank-herbert-a-thorn-in-the-bush-paperback.jpg",
      "format": "paperback",
      "year": 2014,
      "source": "https://www.isfdb.org/cgi-bin/title.cgi?1986507",
      "label": "Trade"
    }
  ],
  "Frank Herbert::Angel's Fall": [
    {
      "file": "frank-herbert-angels-fall-paperback.jpg",
      "format": "paperback",
      "year": 2013,
      "source": "https://en.wikipedia.org/wiki/Angels'_Fall",
      "label": "Trade"
    }
  ],
  "Frank Herbert::Chapterhouse: Dune": [
    {
      "file": "frank-herbert-chapterhouse-dune-hardcover.jpg",
      "format": "hardcover",
      "year": 1985,
      "source": "https://www.isfdb.org/cgi-bin/title.cgi?2259+1",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-chapterhouse-dune-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1986,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32398448803"
    }
  ],
  "Frank Herbert::Children of Dune": [
    {
      "file": "frank-herbert-children-of-dune-hardcover.jpg",
      "format": "hardcover",
      "year": 1976,
      "source": "https://en.wikipedia.org/wiki/Children_of_Dune",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-children-of-dune-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1977,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32401492247"
    }
  ],
  "Frank Herbert::Destination: Void": [
    {
      "file": "frank-herbert-destination-void-paperback.jpg",
      "format": "paperback",
      "year": 1966,
      "source": "https://en.wikipedia.org/wiki/Destination:_Void",
      "label": "Mass Market"
    }
  ],
  "Frank Herbert::Direct Descent": [
    {
      "file": "frank-herbert-direct-descent-paperback.jpg",
      "format": "paperback",
      "year": 1980,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?10218+f",
      "label": "Mass Market"
    }
  ],
  "Frank Herbert::Dune": [
 {
  "file": "frank-herbert-dune-hardcover.jpg",
  "format": "hardcover",
  "year": 1965,
  "source": "https://en.wikipedia.org/wiki/Dune_(novel)",
  "label": "Hardcover"
 },
 {
  "file": "frank-herbert-dune-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1967,
  "source": "https://www.ebay.com/itm/358270091694"
 }
],
  "Frank Herbert::Dune Messiah": [
    {
      "file": "frank-herbert-dune-messiah-hardcover.jpg",
      "format": "hardcover",
      "year": 1969,
      "source": "https://en.wikipedia.org/wiki/Dune_Messiah",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-dune-messiah-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1970,
      "source": "https://www.abebooks.com/9780425018477/plp"
    }
  ],
  "Frank Herbert::Eye": [
    {
      "file": "frank-herbert-eye-paperback.jpg",
      "format": "paperback",
      "year": 1985,
      "source": "https://en.wikipedia.org/wiki/Eye_(short_story_collection)",
      "label": "Mass Market"
    },
    {
      "file": "frank-herbert-eye-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1986,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32174841620"
    }
  ],
  "Frank Herbert::God Emperor of Dune": [
    {
      "file": "frank-herbert-god-emperor-of-dune-hardcover.jpg",
      "format": "hardcover",
      "year": 1981,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?15597",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-god-emperor-of-dune-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1982,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32574322650"
    }
  ],
  "Frank Herbert::Hellstrom's Hive": [
    {
      "file": "frank-herbert-hellstroms-hive-hardcover.jpg",
      "format": "hardcover",
      "year": 1973,
      "source": "https://en.wikipedia.org/wiki/Hellstrom%27s_Hive",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-hellstroms-hive-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1974,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32396979825"
    }
  ],
  "Frank Herbert::Heretics of Dune": [
    {
      "file": "frank-herbert-heretics-of-dune-hardcover.jpg",
      "format": "hardcover",
      "year": 1984,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?127111",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-heretics-of-dune-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1985,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31858306625"
    }
  ],
  "Frank Herbert::High-Opp": [
    {
      "file": "frank-herbert-high-opp-paperback.jpg",
      "format": "paperback",
      "year": 2012,
      "source": "https://en.wikipedia.org/wiki/High-Opp",
      "label": "Trade"
    }
  ],
  "Frank Herbert::Man of Two Worlds": [
    {
      "file": "frank-herbert-man-of-two-worlds-hardcover.jpg",
      "format": "hardcover",
      "year": 1986,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?21314+c",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-man-of-two-worlds-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1987,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31512255320"
    }
  ],
  "Frank Herbert::Soul Catcher": [
    {
      "file": "frank-herbert-soul-catcher-hardcover.jpg",
      "format": "hardcover",
      "year": 1972,
      "source": "https://en.wikipedia.org/wiki/Soul_Catcher_(novel)",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-soul-catcher-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1973,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=189769146"
    }
  ],
  "Frank Herbert::The Ascension Factor": [
    {
      "file": "frank-herbert-the-ascension-factor-hardcover.jpg",
      "format": "hardcover",
      "year": 1988,
      "source": "https://www.isfdb.org/cgi-bin/title.cgi?2256",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-the-ascension-factor-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1989,
      "source": "https://www.abebooks.com/9780441031276/plp"
    }
  ],
  "Frank Herbert::The Best of Frank Herbert": [
    {
      "file": "frank-herbert-the-best-of-frank-herbert-hardcover.jpg",
      "format": "hardcover",
      "year": 1975,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?35782+f",
      "label": "Hardcover"
    }
  ],
  "Frank Herbert::The Book of Frank Herbert": [
    {
      "file": "frank-herbert-the-book-of-frank-herbert-paperback.jpg",
      "format": "paperback",
      "year": 1973,
      "source": "https://en.wikipedia.org/wiki/The_Book_of_Frank_Herbert",
      "label": "Mass Market"
    }
  ],
  "Frank Herbert::The Collected Stories of Frank Herbert": [
    {
      "file": "frank-herbert-the-collected-stories-of-frank-herbert-hardcover.jpg",
      "format": "hardcover",
      "year": 2014,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?482914+c",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-the-collected-stories-of-frank-herbert-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2016,
      "source": "https://www.abebooks.com/9780765336972/plp"
    }
  ],
  "Frank Herbert::The Dosadi Experiment": [
    {
      "file": "frank-herbert-the-dosadi-experiment-hardcover.jpg",
      "format": "hardcover",
      "year": 1977,
      "source": "https://en.wikipedia.org/wiki/The_Dosadi_Experiment",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-the-dosadi-experiment-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1978,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31898821488"
    }
  ],
  "Frank Herbert::The Dragon in the Sea": [
    {
      "file": "frank-herbert-the-dragon-in-the-sea-hardcover.jpg",
      "format": "hardcover",
      "year": 1956,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?245633",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-the-dragon-in-the-sea-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1956,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32149915127"
    }
  ],
  "Frank Herbert::The Eyes of Heisenberg": [
    {
      "file": "frank-herbert-the-eyes-of-heisenberg-paperback.jpg",
      "format": "paperback",
      "year": 1966,
      "source": "https://en.wikipedia.org/wiki/The_Eyes_of_Heisenberg",
      "label": "Mass Market"
    },
    {
      "file": "frank-herbert-the-eyes-of-heisenberg-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1975,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32494723985"
    }
  ],
  "Frank Herbert::The God Makers": [
    {
      "file": "frank-herbert-the-god-makers-hardcover.jpg",
      "format": "hardcover",
      "year": 1972,
      "source": "https://en.wikipedia.org/wiki/The_Godmakers_(novel)",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-the-god-makers-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1973,
      "source": "https://www.abebooks.com/9780425028612/plp"
    }
  ],
  "Frank Herbert::The Green Brain": [
    {
      "file": "frank-herbert-the-green-brain-paperback.jpg",
      "format": "paperback",
      "year": 1966,
      "source": "https://en.wikipedia.org/wiki/The_Green_Brain",
      "label": "Mass Market"
    },
    {
      "file": "frank-herbert-the-green-brain-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1981,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=22609901129"
    }
  ],
  "Frank Herbert::The Heaven Makers": [
    {
      "file": "frank-herbert-the-heaven-makers-paperback.jpg",
      "format": "paperback",
      "year": 1968,
      "source": "https://en.wikipedia.org/wiki/The_Heaven_Makers",
      "label": "Mass Market"
    }
  ],
  "Frank Herbert::The Jesus Incident": [
    {
      "file": "frank-herbert-the-jesus-incident-hardcover.jpg",
      "format": "hardcover",
      "year": 1979,
      "source": "https://en.wikipedia.org/wiki/The_Jesus_Incident",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-the-jesus-incident-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1980,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31113022382"
    }
  ],
  "Frank Herbert::The Lazarus Effect": [
    {
      "file": "frank-herbert-the-lazarus-effect-hardcover.jpg",
      "format": "hardcover",
      "year": 1983,
      "source": "https://isfdb.org/cgi-bin/pl.cgi?228897",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-the-lazarus-effect-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1984,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32561484028"
    }
  ],
  "Frank Herbert::The Priests of Psi": [
    {
      "file": "frank-herbert-the-priests-of-psi-hardcover.jpg",
      "format": "hardcover",
      "year": 1980,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?80163",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-the-priests-of-psi-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1981,
      "source": "https://www.abebooks.com/9780708880784/plp"
    }
  ],
  "Frank Herbert::The Santaroga Barrier": [
    {
      "file": "frank-herbert-the-santaroga-barrier-paperback.jpg",
      "format": "paperback",
      "year": 1968,
      "source": "https://en.wikipedia.org/wiki/The_Santaroga_Barrier",
      "label": "Mass Market"
    },
    {
      "file": "frank-herbert-the-santaroga-barrier-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1970,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31040593197"
    }
  ],
  "Frank Herbert::The White Plague": [
    {
      "file": "frank-herbert-the-white-plague-hardcover.jpg",
      "format": "hardcover",
      "year": 1982,
      "source": "https://en.wikipedia.org/wiki/The_White_Plague",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-the-white-plague-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1983,
      "source": "https://pictures.abebooks.com/isbn/9780425065556-us.jpg"
    }
  ],
  "Frank Herbert::The Worlds of Frank Herbert": [
    {
      "file": "frank-herbert-the-worlds-of-frank-herbert-paperback.jpg",
      "format": "paperback",
      "year": 1970,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?50549",
      "label": "Mass Market"
    },
    {
      "file": "frank-herbert-the-worlds-of-frank-herbert-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1980,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31787733912"
    }
  ],
  "Frank Herbert::Unpublished Stories": [
    {
      "file": "frank-herbert-unpublished-stories-paperback.jpg",
      "format": "paperback",
      "year": 2016,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?580877",
      "label": "Trade"
    }
  ],
  "Frank Herbert::Whipping Star": [
    {
      "file": "frank-herbert-whipping-star-hardcover.jpg",
      "format": "hardcover",
      "year": 1970,
      "source": "https://en.wikipedia.org/wiki/Whipping_Star",
      "label": "Hardcover"
    },
    {
      "file": "frank-herbert-whipping-star-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1970,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31478611436"
    }
  ],
  "Hank Searls::Altitude Zero": [
    {
      "file": "hank-searls-altitude-zero-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1991,
      "source": "https://www.abebooks.com/9780393029895/Altitude-Zero-Searls-Hank-0393029891/plp"
    },
    {
      "file": "hank-searls-altitude-zero-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1993,
      "source": "https://openlibrary.org/books/OL24512858M/Altitude_zero"
    }
  ],
  "Hank Searls::Blood Song": [
    {
      "file": "hank-searls-blood-song-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1984,
      "source": "https://www.abebooks.com/9780394535869/Blood-Song-Searls-Hank-0394535863/plp"
    }
  ],
  "Hank Searls::Firewind": [
    {
      "file": "hank-searls-firewind-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1981,
      "source": "https://www.abebooks.com/9780385170840/Firewind-Searls-Hank-038517084X/plp"
    },
    {
      "file": "hank-searls-firewind-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1982,
      "source": "https://www.bookstores.com/books/firewind-hank-searls/9780425053980"
    }
  ],
  "Hank Searls::Jaws 2": [
    {
      "file": "hank-searls-jaws-2-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1978,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?282710"
    },
    {
      "file": "hank-searls-jaws-2-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1978,
      "source": "https://www.abebooks.com/first-edition/JAWS-Book-Two-April1978-1st-Canadian/32246257845/bd"
    }
  ],
  "Hank Searls::Jaws: The Revenge": [
    {
      "file": "hank-searls-jaws-the-revenge-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1987,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?287425"
    }
  ],
  "Hank Searls::Kataki": [
    {
      "file": "hank-searls-kataki-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1987,
      "source": "https://www.publishersweekly.com/978-0-07-056031-4"
    },
    {
      "file": "hank-searls-kataki-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1988,
      "source": "https://archive.org/details/kataki00hank"
    }
  ],
  "Hank Searls::Never Kill a Cop": [
    {
      "file": "hank-searls-never-kill-a-cop-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1959,
      "source": "https://www.orielisbooks.com/product/9315/Never-Kill-a-Cop"
    }
  ],
  "Hank Searls::Overboard": [
    {
      "file": "hank-searls-overboard-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1977,
      "source": "https://www.biblio.com/9780393083644"
    },
    {
      "file": "hank-searls-overboard-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1978,
      "source": "https://openlibrary.org/books/OL11076461M/Overboard"
    }
  ],
  "Hank Searls::Pentagon": [
    {
      "file": "hank-searls-pentagon-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1971,
      "source": "https://www.boekmeter.nl/book/35625/info/"
    },
    {
      "file": "hank-searls-pentagon-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1972,
      "source": "https://archive.org/details/pentagonfirstpri0000hank"
    }
  ],
  "Hank Searls::Sounding": [
    {
      "file": "hank-searls-sounding-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1982,
      "source": "https://www.kirkusreviews.com/book-reviews/a/hank-searls-8/sounding/"
    },
    {
      "file": "hank-searls-sounding-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1982,
      "source": "https://openlibrary.org/books/OL3785861M/Sounding"
    }
  ],
  "Hank Searls::The Adventures of Mike Blair": [
    {
      "file": "hank-searls-the-adventures-of-mike-blair-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1988,
      "source": "https://openlibrary.org/books/OL2402908M/The_adventures_of_Mike_Blair"
    }
  ],
  "Hank Searls::The Astronaut": [
    {
      "file": "hank-searls-the-astronaut-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1962,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?995590"
    }
  ],
  "Hank Searls::The Big X": [
    {
      "file": "hank-searls-the-big-x-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1959,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?35975"
    },
    {
      "file": "hank-searls-the-big-x-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1960,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?333976"
    }
  ],
  "Hank Searls::The Complete Cases of Mike Blair": [
    {
      "file": "hank-searls-the-complete-cases-of-mike-blair-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2020,
      "source": "https://steegerbooks.com/shop/the-complete-cases-of-mike-blair-the-dime-detective-library-hank-searls/"
    }
  ],
  "Hank Searls::The Crowded Sky": [
    {
      "file": "hank-searls-the-crowded-sky-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1960,
      "source": "https://openlibrary.org/books/OL5795599M"
    },
    {
      "file": "hank-searls-the-crowded-sky-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1960,
      "source": "https://openlibrary.org/books/OL47767237M"
    }
  ],
  "Hank Searls::The Hero Ship": [
    {
      "file": "hank-searls-the-hero-ship-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1969,
      "source": "https://www.iberlibro.com/primera-edicion/HERO-SHIP-Searls-Hank-Cleveland-World/30026622438/bd"
    },
    {
      "file": "hank-searls-the-hero-ship-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1970,
      "source": "https://www.biblio.com/booksearch/author/searls-hank/title/the-hero-ship"
    }
  ],
  "Hank Searls::The Lost Prince: Young Joe, the Forgotten Kennedy": [
    {
      "file": "hank-searls-the-lost-prince-young-joe-the-forgotten-kennedy-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1969,
      "source": "https://www.biblio.com/book/lost-prince-young-joe-forgotten-kennedy/d/1471408371"
    },
    {
      "file": "hank-searls-the-lost-prince-young-joe-the-forgotten-kennedy-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1971,
      "source": "https://www.abebooks.com/LOST-PRINCE-Young-Joe-Forgotten-Kennedy/13914431323/bd"
    }
  ],
  "Hank Searls::The New Breed": [
    {
      "file": "hank-searls-the-new-breed-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1962,
      "source": "https://www.readinkbooks.com/product/22737/The-New-Breed"
    }
  ],
  "Hank Searls::The Penetrators": [
    {
      "file": "hank-searls-the-penetrators-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1966,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?365040"
    }
  ],
  "Hank Searls::The Pilgrim Project": [
    {
      "file": "hank-searls-the-pilgrim-project-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1964,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?45308"
    },
    {
      "file": "hank-searls-the-pilgrim-project-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1965,
      "source": "https://www.isfdb.org/cgi-bin/pl.cgi?210105"
    }
  ],
  "Ingo Swann::Bigger than Life": [
    {
      "file": "ingo-swann-bigger-than-life-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1971,
      "source": "https://openlibrary.org/works/OL15667938W/Bigger_than_Life"
    }
  ],
  "Ingo Swann::Cosmic Art": [
    {
      "file": "ingo-swann-cosmic-art-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1975,
      "source": "https://openlibrary.org/works/OL7204813W"
    }
  ],
  "Ingo Swann::Penetration: The Question of Extraterrestrial and Human Telepathy": [
    {
      "file": "ingo-swann-penetration-the-question-of-extraterrestrial-and-human-telepathy-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1998,
      "source": "https://openlibrary.org/books/OL8554746M/Penetration"
    }
  ],
  "Ingo Swann::Psychic Sexuality": [
    {
      "file": "ingo-swann-psychic-sexuality-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1999,
      "source": "https://openlibrary.org/books/OL11743907M/Psychic_sexuality"
    }
  ],
  "Ingo Swann::Purple Fables: Quartet": [
    {
      "file": "ingo-swann-purple-fables-quartet-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1994,
      "source": "https://openlibrary.org/books/OL855788M/Purple_fables_(quartet)"
    }
  ],
  "Ingo Swann::Star Fire": [
    {
      "file": "ingo-swann-star-fire-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1978,
      "source": "https://openlibrary.org/books/OL9460338M/Star_Fire"
    },
    {
      "file": "ingo-swann-star-fire-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1978,
      "source": "https://openlibrary.org/books/OL7518217M/Star_fire"
    }
  ],
  "Ingo Swann::The Great Apparitions of Mary": [
    {
      "file": "ingo-swann-the-great-apparitions-of-mary-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1996,
      "source": "https://openlibrary.org/works/OL3068400W/The_Great_Apparitions_of_Mary"
    }
  ],
  "Ingo Swann::The Natural ESP": [
    {
      "file": "ingo-swann-the-natural-esp-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1987,
      "source": "https://openlibrary.org/books/OL2741661M/Natural_ESP"
    }
  ],
  "Ingo Swann::The Windy Song": [
    {
      "file": "ingo-swann-the-windy-song-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2020,
      "source": "https://centerlane-rv.org/books/windy-song"
    }
  ],
  "Ingo Swann::The Wisdom Category": [
    {
      "file": "ingo-swann-the-wisdom-category-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2003,
      "source": "https://www.abebooks.com/first-edition/Wisdom-Category-Shedding-Light-Lost-Swann/30620697136/bd"
    }
  ],
  "Ingo Swann::To Kiss Earth Good-Bye": [
    {
      "file": "ingo-swann-to-kiss-earth-good-bye-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1975,
      "source": "https://openlibrary.org/works/OL3068407W/To_kiss_earth_good-bye"
    },
    {
      "file": "ingo-swann-to-kiss-earth-good-bye-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1977,
      "source": "https://postmarkedfromthestars.com/products/to-kiss-earth-good-bye-ingo-swann-1977-dell-books-paperback"
    }
  ],
  "Ingo Swann::What Will Happen to You When the Soviets Take Over": [
    {
      "file": "ingo-swann-what-will-happen-to-you-when-the-soviets-take-over-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1980,
      "source": "https://openlibrary.org/works/OL19447930W"
    }
  ],
  "Ingo Swann::Your Nostradamus Factor": [
    {
      "file": "ingo-swann-your-nostradamus-factor-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1993,
      "source": "https://www.biblio.com/book/your-nostradamus-factor-ingo-swann/d/461986220"
    }
  ],
  "Ingo Swann::Master of Harmlessness": [
    {
      "file": "ingo-swann-master-of-harmlessness-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2021,
      "source": "https://www.isfdb.org/cgi-bin/title.cgi?2832569"
    }
  ],
  "Ingo Swann::Preserving the Psychic Child": [
    {
      "file": "ingo-swann-preserving-the-psychic-child-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2020,
      "source": "https://bookshop.org/p/books/preserving-the-psychic-child-ingo-swann/3bc82ae956969de6?ean=9781949214345"
    }
  ],
  "Ingo Swann::Psychic Literacy: & the Coming Psychic Renaissance": [
    {
      "file": "ingo-swann-psychic-literacy-the-coming-psychic-renaissance-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2018,
      "source": "https://www.indigo.ca/products/psychic-literacy-1"
    }
  ],
  "Ingo Swann::Resurrecting the Mysterious: Ingo Swann's 'Great Lost Work'": [
    {
      "file": "ingo-swann-resurrecting-the-mysterious-ingo-swann-s-great-lost-work-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2020,
      "source": "https://openlibrary.org/books/OL35291358M/Resurrecting_the_Mysterious"
    }
  ],
  "Ingo Swann::Stardust Highways: Ingo Swann's Art of Entertaining": [
    {
      "file": "ingo-swann-stardust-highways-ingo-swann-s-art-of-entertaining-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2023,
      "source": "https://bookshop.org/p/books/stardust-highways-ingo-swann-s-art-of-entertaining-ingo-swann/0b4724d89a6c963b?&ean=9781949214703&next=t"
    }
  ],
  "Ingo Swann::Why Do We Feel There Is More to Us Than We, or Anyone, Knows?": [
    {
      "file": "ingo-swann-why-do-we-feel-there-is-more-to-us-than-we-or-anyone-knows-about-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2024,
      "source": "https://www.indigo.ca/products/why-do-we-feel-there-is-more-to-us-than-we-or-anyone-knows"
    }
  ],
  "Robin Cook::Acceptable Risk": [
    {
      "file": "robin-cook-acceptable-risk-hardcover.jpg",
      "format": "hardcover",
      "year": 1995,
      "source": "https://en.wikipedia.org/wiki/Acceptable_Risk_(novel)"
    }
  ],
  "Robin Cook::Coma": [
    {
      "file": "robin-cook-coma-hardcover.jpg",
      "format": "hardcover",
      "year": 1977,
      "source": "https://en.wikipedia.org/wiki/Coma_(novel)"
    }
  ],
  "Robin Cook::Fever": [
    {
      "file": "robin-cook-fever-hardcover.jpg",
      "format": "hardcover",
      "year": 1982,
      "source": "https://en.wikipedia.org/wiki/Fever_(Cook_novel)"
    }
  ],
  "Robin Cook::Outbreak": [
    {
      "file": "robin-cook-outbreak-hardcover.jpg",
      "format": "hardcover",
      "year": 1987,
      "source": "https://en.wikipedia.org/wiki/Outbreak_(novel)"
    }
  ],
  "Stephen King::'Salem's Lot": [
    {
      "file": "stephen-king-salem-s-lot-hardcover.jpg",
      "format": "hardcover",
      "year": 1975,
      "source": "https://www.stephenkingcollector.com/1st/salemslot.html"
    },
    {
      "file": "stephen-king-salem-s-lot-paperback.jpg",
      "format": "paperback",
      "year": 1976,
      "source": "https://www.abebooks.com/first-edition/SALEMS-LOT-STEPHEN-KING-Signet-New/31668897142/bd"
    }
  ],
  "Stephen King::11/22/63": [
    {
      "file": "stephen-king-11-22-63-hardcover.jpg",
      "format": "hardcover",
      "year": 2011,
      "source": "https://www.stephenkingcollector.com/1st/112263.html"
    }
  ],
  "Stephen King::Bag of Bones": [
    {
      "file": "stephen-king-bag-of-bones-hardcover.jpg",
      "format": "hardcover",
      "year": 1998,
      "source": "https://www.stephenkingcollector.com/1st/bagofbones.html"
    }
  ],
  "Stephen King::Billy Summers": [
    {
      "file": "stephen-king-billy-summers-hardcover.jpg",
      "format": "hardcover",
      "year": 2021,
      "source": "https://www.stephenkingcollector.com/1st/billysummers.html"
    }
  ],
  "Stephen King::Black House": [
    {
      "file": "stephen-king-black-house-hardcover.jpg",
      "format": "hardcover",
      "year": 2001,
      "source": "https://www.stephenkingcollector.com/1st/blackhouse.html"
    }
  ],
  "Stephen King::Blaze": [
    {
      "file": "stephen-king-blaze-hardcover.jpg",
      "format": "hardcover",
      "year": 2007,
      "source": "https://www.stephenkingcollector.com/1st/blaze.html"
    }
  ],
  "Stephen King::Blockade Billy": [
    {
      "file": "stephen-king-blockade-billy-hardcover.jpg",
      "format": "hardcover",
      "year": 2010,
      "source": "https://www.stephenkingcollector.com/1st/blockadebilly.html"
    }
  ],
  "Stephen King::Carrie": [
    {
      "file": "stephen-king-carrie-hardcover.jpg",
      "format": "hardcover",
      "year": 1974,
      "source": "https://www.stephenkingcollector.com/1st/carrie.html"
    },
    {
      "file": "stephen-king-carrie-paperback.jpg",
      "format": "paperback",
      "year": 1975,
      "source": "https://www.abebooks.com/first-edition/CARRIE-Signet-E6410-1st-Paperback-1975/32230715528/bd"
    }
  ],
  "Stephen King::Cell": [
    {
      "file": "stephen-king-cell-hardcover.jpg",
      "format": "hardcover",
      "year": 2006,
      "source": "https://www.stephenkingcollector.com/1st/cell.html"
    }
  ],
  "Stephen King::Christine": [
    {
      "file": "stephen-king-christine-hardcover.jpg",
      "format": "hardcover",
      "year": 1983,
      "source": "https://www.stephenkingcollector.com/1st/christine.html"
    },
    {
      "file": "stephen-king-christine-paperback.jpg",
      "format": "paperback",
      "year": 1983,
      "source": "https://www.abebooks.com/first-edition/CHRISTINE-King-Stephen-Signet-NY/32502801092/bd"
    }
  ],
  "Stephen King::Cujo": [
    {
      "file": "stephen-king-cujo-hardcover.jpg",
      "format": "hardcover",
      "year": 1981,
      "source": "https://www.stephenkingcollector.com/1st/cujo.html"
    },
    {
      "file": "stephen-king-cujo-paperback.jpg",
      "format": "paperback",
      "year": 1982,
      "source": "https://www.abebooks.com/first-edition/CUJO-Signet-AE1729-August-1982-1st/32230719329/bd"
    }
  ],
  "Stephen King::Danse Macabre": [
    {
      "file": "stephen-king-danse-macabre-hardcover.jpg",
      "format": "hardcover",
      "year": 1981,
      "source": "https://www.stephenkingcollector.com/1st/danse.html"
    }
  ],
  "Stephen King::Desperation": [
    {
      "file": "stephen-king-desperation-hardcover.jpg",
      "format": "hardcover",
      "year": 1996,
      "source": "https://www.stephenkingcollector.com/1st/desperation.html"
    }
  ],
  "Stephen King::Different Seasons": [
    {
      "file": "stephen-king-different-seasons-hardcover.jpg",
      "format": "hardcover",
      "year": 1982,
      "source": "https://www.stephenkingcollector.com/1st/differentseasons.html"
    }
  ],
  "Stephen King::Doctor Sleep": [
    {
      "file": "stephen-king-doctor-sleep-hardcover.jpg",
      "format": "hardcover",
      "year": 2013,
      "source": "https://www.stephenkingcollector.com/1st/doctorsleep.html"
    }
  ],
  "Stephen King::Dolores Claiborne": [
    {
      "file": "stephen-king-dolores-claiborne-hardcover.jpg",
      "format": "hardcover",
      "year": 1992,
      "source": "https://www.stephenkingcollector.com/1st/doloresclaiborne.html"
    }
  ],
  "Stephen King::Dreamcatcher": [
    {
      "file": "stephen-king-dreamcatcher-hardcover.jpg",
      "format": "hardcover",
      "year": 2001,
      "source": "https://www.stephenkingcollector.com/1st/dreamcatcher.html"
    }
  ],
  "Stephen King::Duma Key": [
    {
      "file": "stephen-king-duma-key-hardcover.jpg",
      "format": "hardcover",
      "year": 2008,
      "source": "https://www.stephenkingcollector.com/1st/dumakey.html"
    }
  ],
  "Stephen King::Elevation": [
    {
      "file": "stephen-king-elevation-hardcover.jpg",
      "format": "hardcover",
      "year": 2018,
      "source": "https://www.stephenkingcollector.com/1st/elevation.html"
    }
  ],
  "Stephen King::End of Watch": [
    {
      "file": "stephen-king-end-of-watch-hardcover.jpg",
      "format": "hardcover",
      "year": 2016,
      "source": "https://www.stephenkingcollector.com/1st/endofwatch.html"
    }
  ],
  "Stephen King::Everything's Eventual": [
    {
      "file": "stephen-king-everything-s-eventual-hardcover.jpg",
      "format": "hardcover",
      "year": 2002,
      "source": "https://www.stephenkingcollector.com/1st/eventual.html"
    }
  ],
  "Stephen King::Fairy Tale": [
    {
      "file": "stephen-king-fairy-tale-hardcover.jpg",
      "format": "hardcover",
      "year": 2022,
      "source": "https://www.stephenkingcollector.com/1st/FairyTale.html"
    }
  ],
  "Stephen King::Finders Keepers": [
    {
      "file": "stephen-king-finders-keepers-hardcover.jpg",
      "format": "hardcover",
      "year": 2015,
      "source": "https://www.stephenkingcollector.com/1st/finderskeepers.html"
    }
  ],
  "Stephen King::Firestarter": [
    {
      "file": "stephen-king-firestarter-hardcover.jpg",
      "format": "hardcover",
      "year": 1980,
      "source": "https://www.stephenkingcollector.com/1st/firestarter.html"
    }
  ],
  "Stephen King::Four Past Midnight": [
    {
      "file": "stephen-king-four-past-midnight-hardcover.jpg",
      "format": "hardcover",
      "year": 1990,
      "source": "https://www.stephenkingcollector.com/1st/fourpastmidnight.html"
    }
  ],
  "Stephen King::From a Buick 8": [
    {
      "file": "stephen-king-from-a-buick-8-hardcover.jpg",
      "format": "hardcover",
      "year": 2002,
      "source": "https://www.stephenkingcollector.com/1st/buick8.html"
    }
  ],
  "Stephen King::Full Dark, No Stars": [
    {
      "file": "stephen-king-full-dark-no-stars-hardcover.jpg",
      "format": "hardcover",
      "year": 2010,
      "source": "https://www.stephenkingcollector.com/1st/fulldarknostars.html"
    }
  ],
  "Stephen King::Gerald's Game": [
    {
      "file": "stephen-king-gerald-s-game-hardcover.jpg",
      "format": "hardcover",
      "year": 1992,
      "source": "https://www.stephenkingcollector.com/1st/geraldsgame.html"
    }
  ],
  "Stephen King::Gwendy's Button Box": [
    {
      "file": "stephen-king-gwendy-s-button-box-hardcover.jpg",
      "format": "hardcover",
      "year": 2017,
      "source": "https://www.stephenkingcollector.com/1st/gwendysbuttonbox.html"
    }
  ],
  "Stephen King::Gwendy's Final Task": [
    {
      "file": "stephen-king-gwendy-s-final-task-hardcover.jpg",
      "format": "hardcover",
      "year": 2022,
      "source": "https://www.stephenkingcollector.com/1st/gwendysfinaltask.html"
    }
  ],
  "Stephen King::Hearts in Atlantis": [
    {
      "file": "stephen-king-hearts-in-atlantis-hardcover.jpg",
      "format": "hardcover",
      "year": 1999,
      "source": "https://www.stephenkingcollector.com/1st/heartsinatlantis.html"
    }
  ],
  "Stephen King::Holly": [
    {
      "file": "stephen-king-holly-hardcover.jpg",
      "format": "hardcover",
      "year": 2023,
      "source": "https://www.stephenkingcollector.com/1st/holly.html"
    }
  ],
  "Stephen King::If It Bleeds": [
    {
      "file": "stephen-king-if-it-bleeds-hardcover.jpg",
      "format": "hardcover",
      "year": 2020,
      "source": "https://www.stephenkingcollector.com/1st/ifitbleeds.html"
    }
  ],
  "Stephen King::Insomnia": [
    {
      "file": "stephen-king-insomnia-hardcover.jpg",
      "format": "hardcover",
      "year": 1994,
      "source": "https://www.stephenkingcollector.com/1st/insomnia.html"
    }
  ],
  "Stephen King::It": [
    {
      "file": "stephen-king-it-hardcover.jpg",
      "format": "hardcover",
      "year": 1986,
      "source": "https://www.stephenkingcollector.com/1st/it.html"
    },
    {
      "file": "stephen-king-it-paperback.jpg",
      "format": "paperback",
      "year": 1987,
      "source": "https://www.abebooks.com/first-edition/King-Stephen-Signet/32573225162/bd"
    }
  ],
  "Stephen King::Joyland": [
    {
      "file": "stephen-king-joyland-paperback.jpg",
      "format": "paperback",
      "year": 2013,
      "source": "https://www.stephenkingcollector.com/1st/joyland.html"
    }
  ],
  "Stephen King::Just After Sunset": [
    {
      "file": "stephen-king-just-after-sunset-hardcover.jpg",
      "format": "hardcover",
      "year": 2008,
      "source": "https://www.stephenkingcollector.com/1st/justaftersunset.html"
    }
  ],
  "Stephen King::Later": [
    {
      "file": "stephen-king-later-paperback.jpg",
      "format": "paperback",
      "year": 2021,
      "source": "https://www.stephenkingcollector.com/1st/later.html"
    }
  ],
  "Stephen King::Lisey's Story": [
    {
      "file": "stephen-king-lisey-s-story-hardcover.jpg",
      "format": "hardcover",
      "year": 2006,
      "source": "https://www.stephenkingcollector.com/1st/lisey.html"
    }
  ],
  "Stephen King::Misery": [
    {
      "file": "stephen-king-misery-hardcover.jpg",
      "format": "hardcover",
      "year": 1987,
      "source": "https://www.stephenkingcollector.com/1st/misery.html"
    },
    {
      "file": "stephen-king-misery-paperback.jpg",
      "format": "paperback",
      "year": 1988,
      "source": "https://www.abebooks.com/first-edition/Misery-King-Stephen-Signet/31444026993/bd"
    }
  ],
  "Stephen King::Mr. Mercedes": [
    {
      "file": "stephen-king-mr-mercedes-hardcover.jpg",
      "format": "hardcover",
      "year": 2014,
      "source": "https://www.stephenkingcollector.com/1st/mrmercedes.html"
    }
  ],
  "Stephen King::Needful Things": [
    {
      "file": "stephen-king-needful-things-hardcover.jpg",
      "format": "hardcover",
      "year": 1991,
      "source": "https://www.stephenkingcollector.com/1st/needfulthings.html"
    }
  ],
  "Stephen King::Never Flinch": [
    {
      "file": "stephen-king-never-flinch-hardcover.jpg",
      "format": "hardcover",
      "year": 2025,
      "source": "https://www.stephenkingcollector.com/1st/neverflinch.html"
    }
  ],
  "Stephen King::Night Shift": [
    {
      "file": "stephen-king-night-shift-hardcover.jpg",
      "format": "hardcover",
      "year": 1978,
      "source": "https://www.stephenkingcollector.com/1st/nightshift.html"
    },
    {
      "file": "stephen-king-night-shift-paperback.jpg",
      "format": "paperback",
      "year": 1979,
      "source": "https://www.abebooks.com/first-edition/Night-Shift-King-Stephen-Signet/32487205922/bd"
    }
  ],
  "Stephen King::Nightmares & Dreamscapes": [
    {
      "file": "stephen-king-nightmares-dreamscapes-hardcover.jpg",
      "format": "hardcover",
      "year": 1993,
      "source": "https://www.stephenkingcollector.com/1st/nightmares.html"
    }
  ],
  "Stephen King::On Writing": [
    {
      "file": "stephen-king-on-writing-hardcover.jpg",
      "format": "hardcover",
      "year": 2000,
      "source": "https://www.stephenkingcollector.com/1st/onwriting.html"
    }
  ],
  "Stephen King::Pet Sematary": [
    {
      "file": "stephen-king-pet-sematary-hardcover.jpg",
      "format": "hardcover",
      "year": 1983,
      "source": "https://www.stephenkingcollector.com/1st/petsematary.html"
    },
    {
      "file": "stephen-king-pet-sematary-paperback.jpg",
      "format": "paperback",
      "year": 1984,
      "source": "https://www.abebooks.com/first-edition/Pet-Sematary-1st-Printing-%244.50-Signet/32582145803/bd"
    }
  ],
  "Stephen King::Rage": [
    {
      "file": "stephen-king-rage-paperback.jpg",
      "format": "paperback",
      "year": 1977,
      "source": "https://www.stephenkingcollector.com/1st/rage.html"
    }
  ],
  "Stephen King::Revival": [
    {
      "file": "stephen-king-revival-hardcover.jpg",
      "format": "hardcover",
      "year": 2014,
      "source": "https://www.stephenkingcollector.com/1st/revival.html"
    }
  ],
  "Stephen King::Roadwork": [
    {
      "file": "stephen-king-roadwork-paperback.jpg",
      "format": "paperback",
      "year": 1981,
      "source": "https://www.stephenkingcollector.com/1st/roadwork.html"
    }
  ],
  "Stephen King::Rose Madder": [
    {
      "file": "stephen-king-rose-madder-hardcover.jpg",
      "format": "hardcover",
      "year": 1995,
      "source": "https://www.stephenkingcollector.com/1st/rosemadder.html"
    }
  ],
  "Stephen King::Skeleton Crew": [
    {
      "file": "stephen-king-skeleton-crew-hardcover.jpg",
      "format": "hardcover",
      "year": 1985,
      "source": "https://www.stephenkingcollector.com/1st/skeletoncrew.html"
    },
    {
      "file": "stephen-king-skeleton-crew-paperback.jpg",
      "format": "paperback",
      "year": 1986,
      "source": "https://www.abebooks.com/first-edition/Skeleton-Crew-Stephen-King-Signet/32384994618/bd"
    }
  ],
  "Stephen King::Sleeping Beauties": [
    {
      "file": "stephen-king-sleeping-beauties-hardcover.jpg",
      "format": "hardcover",
      "year": 2017,
      "source": "https://www.stephenkingcollector.com/1st/sleepingbeauties.html"
    }
  ],
  "Stephen King::The Bazaar of Bad Dreams": [
    {
      "file": "stephen-king-the-bazaar-of-bad-dreams-hardcover.jpg",
      "format": "hardcover",
      "year": 2015,
      "source": "https://www.stephenkingcollector.com/1st/bazaarofbaddreams.html"
    }
  ],
  "Stephen King::The Colorado Kid": [
    {
      "file": "stephen-king-the-colorado-kid-paperback.jpg",
      "format": "paperback",
      "year": 2005,
      "source": "https://www.stephenkingcollector.com/1st/coloradokid.html"
    }
  ],
  "Stephen King::The Dark Half": [
    {
      "file": "stephen-king-the-dark-half-hardcover.jpg",
      "format": "hardcover",
      "year": 1989,
      "source": "https://www.stephenkingcollector.com/1st/darkhalf.html"
    },
    {
      "file": "stephen-king-the-dark-half-paperback.jpg",
      "format": "paperback",
      "year": 1990,
      "source": "https://www.abebooks.com/first-edition/Dark-Half-King-Stephen-Signet/31523527983/bd"
    }
  ],
  "Stephen King::The Dark Tower": [
    {
      "file": "stephen-king-the-dark-tower-hardcover.jpg",
      "format": "hardcover",
      "year": 2004,
      "source": "https://www.stephenkingcollector.com/1st/thedarktower7.html"
    }
  ],
  "Stephen King::The Dark Tower: Song of Susannah": [
    {
      "file": "stephen-king-the-dark-tower-song-of-susannah-hardcover.jpg",
      "format": "hardcover",
      "year": 2004,
      "source": "https://www.stephenkingcollector.com/1st/songofsusannah.html"
    }
  ],
  "Stephen King::The Dark Tower: The Drawing of the Three": [
    {
      "file": "stephen-king-the-dark-tower-the-drawing-of-the-three-hardcover.jpg",
      "format": "hardcover",
      "year": 1987,
      "source": "https://www.stephenkingcollector.com/limited/dt2.html"
    }
  ],
  "Stephen King::The Dark Tower: The Waste Lands": [
    {
      "file": "stephen-king-the-dark-tower-the-waste-lands-hardcover.jpg",
      "format": "hardcover",
      "year": 1991,
      "source": "https://www.stephenkingcollector.com/limited/dt3.html"
    }
  ],
  "Stephen King::The Dark Tower: Wizard and Glass": [
    {
      "file": "stephen-king-the-dark-tower-wizard-and-glass-hardcover.jpg",
      "format": "hardcover",
      "year": 1997,
      "source": "https://www.stephenkingcollector.com/limited/dt4.html"
    }
  ],
  "Stephen King::The Dark Tower: Wolves of the Calla": [
    {
      "file": "stephen-king-the-dark-tower-wolves-of-the-calla-hardcover.jpg",
      "format": "hardcover",
      "year": 2003,
      "source": "https://www.stephenkingcollector.com/1st/wolves.html"
    }
  ],
  "Stephen King::The Dead Zone": [
    {
      "file": "stephen-king-the-dead-zone-hardcover.jpg",
      "format": "hardcover",
      "year": 1979,
      "source": "https://www.stephenkingcollector.com/1st/deadzone.html"
    },
    {
      "file": "stephen-king-the-dead-zone-paperback.jpg",
      "format": "paperback",
      "year": 1980,
      "source": "https://www.abebooks.com/first-edition/Dead-Zone-Signet-E9338-August-1980/32230718408/bd"
    }
  ],
  "Stephen King::The Girl Who Loved Tom Gordon": [
    {
      "file": "stephen-king-the-girl-who-loved-tom-gordon-hardcover.jpg",
      "format": "hardcover",
      "year": 1999,
      "source": "https://www.stephenkingcollector.com/1st/tomgordon.html"
    }
  ],
  "Stephen King::The Institute": [
    {
      "file": "stephen-king-the-institute-hardcover.jpg",
      "format": "hardcover",
      "year": 2019,
      "source": "https://www.stephenkingcollector.com/1st/institute.html"
    }
  ],
  "Stephen King::The Long Walk": [
    {
      "file": "stephen-king-the-long-walk-paperback.jpg",
      "format": "paperback",
      "year": 1979,
      "source": "https://www.stephenkingcollector.com/1st/longwalk.html"
    }
  ],
  "Stephen King::The Outsider": [
    {
      "file": "stephen-king-the-outsider-hardcover.jpg",
      "format": "hardcover",
      "year": 2018,
      "source": "https://www.stephenkingcollector.com/1st/outsider.html"
    }
  ],
  "Stephen King::The Regulators": [
    {
      "file": "stephen-king-the-regulators-hardcover.jpg",
      "format": "hardcover",
      "year": 1996,
      "source": "https://www.stephenkingcollector.com/1st/regulators.html"
    }
  ],
  "Stephen King::The Running Man": [
    {
      "file": "stephen-king-the-running-man-paperback.jpg",
      "format": "paperback",
      "year": 1982,
      "source": "https://www.stephenkingcollector.com/1st/runningman.html"
    }
  ],
  "Stephen King::The Shining": [
    {
      "file": "stephen-king-the-shining-hardcover.jpg",
      "format": "hardcover",
      "year": 1977,
      "source": "https://www.stephenkingcollector.com/1st/shining.html"
    }
  ],
  "Stephen King::The Stand": [
    {
      "file": "stephen-king-the-stand-hardcover.jpg",
      "format": "hardcover",
      "year": 1978,
      "source": "https://www.stephenkingcollector.com/1st/stand.html"
    }
  ],
  "Stephen King::The Talisman": [
    {
      "file": "stephen-king-the-talisman-hardcover.jpg",
      "format": "hardcover",
      "year": 1984,
      "source": "https://www.stephenkingcollector.com/1st/talisman.html"
    }
  ],
  "Stephen King::The Tommyknockers": [
    {
      "file": "stephen-king-the-tommyknockers-hardcover.jpg",
      "format": "hardcover",
      "year": 1987,
      "source": "https://www.stephenkingcollector.com/1st/tommyknockers.html"
    }
  ],
  "Stephen King::Thinner": [
    {
      "file": "stephen-king-thinner-hardcover.jpg",
      "format": "hardcover",
      "year": 1984,
      "source": "https://www.stephenkingcollector.com/1st/thinner.html"
    }
  ],
  "Stephen King::Under the Dome": [
    {
      "file": "stephen-king-under-the-dome-hardcover.jpg",
      "format": "hardcover",
      "year": 2009,
      "source": "https://www.stephenkingcollector.com/1st/underthedome.html"
    }
  ],
  "Stephen King::You Like It Darker": [
    {
      "file": "stephen-king-you-like-it-darker-hardcover.jpg",
      "format": "hardcover",
      "year": 2024,
      "source": "https://www.stephenkingcollector.com/1st/youlikeitdarker.html"
    }
  ],
  "Thomas Page::The Hephaestus Plague": [
      {
          "file": "thomas-page-the-hephaestus-plague-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1973,
          "source": "https://www.abebooks.com/first-edition/Hephaestus-Plague-Thomas-Page-First-Edition/32384154379/bd"
      },
      {
          "file": "thomas-page-the-hephaestus-plague-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1975,
          "source": "https://essef.nl/boeken/en/P.html"
      }
  ],
  "Thomas Page::The Spirit": [
      {
          "file": "thomas-page-the-spirit-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1977,
          "source": "https://www.ebay.com/itm/235680046006"
      },
      {
          "file": "thomas-page-the-spirit-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1978,
          "source": "https://www.iberlibro.com/9780345276391/Spirit-Page-Thomas-0345276396/plp"
      }
  ],
  "Thomas Page::Sigmet Active": [
 {
  "file": "thomas-page-sigmet-active-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1980,
  "source": "https://www.abebooks.com/9780441763306/Sigmet-Active-Thomas-Page-0441763308/plp"
 },
 {
  "file": "thomas-page-sigmet-active-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 1978,
  "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780812907742"
 }
],
  "Thomas Page::Recall": [
      {
          "file": "thomas-page-recall-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1979,
          "source": "https://www.oldscrolls.com/assets/images/product/022041.jpg"
      },
      {
          "file": "thomas-page-recall-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1982,
          "source": "https://vintagebookseller.myshopify.com/products/recall"
      }
  ],
  "Thomas Page::The Man Who Would Not Die": [
      {
          "file": "thomas-page-the-man-who-would-not-die-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1982,
          "source": "https://www.isfdb.org/cgi-bin/pl.cgi?279798"
      }
  ],
  "John Saul::Suffer the Children": [
    {
      "file": "john-saul-suffer-the-children-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1977,
      "source": "https://i.ebayimg.com/images/g/-CEAAOSwCHJnmR~L/s-l600.webp"
    },
    {
      "file": "john-saul-suffer-the-children-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1977,
      "source": "https://www.abebooks.com/9780440182931/Suffer-Children-Saul-John-044018293X/plp"
    }
  ],
  "John Saul::Punish the Sinners": [
    {
      "file": "john-saul-punish-the-sinners-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1978,
      "source": "https://www.abebooks.com/9780440170846/Punish-Sinners-Saul-John-0440170842/plp"
    }
  ],
  "John Saul::Cry for the Strangers": [
    {
      "file": "john-saul-cry-for-the-strangers-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1979,
      "source": "https://www.abebooks.com/9780440118695/Cry-Strangers-John-Saul-0440118697/plp"
    }
  ],
  "John Saul::Comes the Blind Fury": [
    {
      "file": "john-saul-comes-the-blind-fury-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1980,
      "source": "https://archive.org/details/comesblindfury00saulrich"
    },
    {
      "file": "john-saul-comes-the-blind-fury-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1980,
      "source": "https://www.abebooks.com/9780440114284/Comes-Blind-Fury-Saul-John-0440114284/plp"
    }
  ],
  "John Saul::When the Wind Blows": [
    {
      "file": "john-saul-when-the-wind-blows-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1981,
      "source": "https://www.ebay.com/itm/317460725327"
    },
    {
      "file": "john-saul-when-the-wind-blows-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1981,
      "source": "https://www.abebooks.com/9780440198574/When-Wind-Blows-Saul-John-0440198577/plp"
    }
  ],
  "John Saul::The God Project": [
    {
      "file": "john-saul-the-god-project-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1982,
      "source": "https://www.abebooks.com/9780553050219/God-Project-Saul-John-0553050214/plp"
    },
    {
      "file": "john-saul-the-god-project-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1983,
      "source": "https://www.biblio.com/9780553233360"
    }
  ],
  "John Saul::Nathaniel": [
    {
      "file": "john-saul-nathaniel-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1984,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31116434382"
    },
    {
      "file": "john-saul-nathaniel-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1984,
      "source": "https://www.abebooks.com/9780553241723/Nathaniel-Saul-John-0553241729/plp"
    }
  ],
  "John Saul::Brainchild": [
    {
      "file": "john-saul-brainchild-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1985,
      "source": "https://paperbackpalette.blogspot.com/2021/07/hiram-richardson.html"
    },
    {
      "file": "john-saul-brainchild-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1985,
      "source": "https://www.abebooks.com/9780553249750/Brainchild-Saul-John-0553249754/plp"
    }
  ],
  "John Saul::Hellfire": [
    {
      "file": "john-saul-hellfire-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1986,
      "source": "https://bookshopapocalypse.com/products/hellfire-by-john-saul-bce"
    },
    {
      "file": "john-saul-hellfire-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1986,
      "source": "https://johnsaul.com/books2/"
    }
  ],
  "John Saul::The Unwanted": [
    {
      "file": "john-saul-the-unwanted-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1987,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=22520868502"
    },
    {
      "file": "john-saul-the-unwanted-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1987,
      "source": "https://www.abebooks.com/9780553266573/Unwanted-Saul-John-0553266578/plp"
    }
  ],
  "John Saul::The Unloved": [
    {
      "file": "john-saul-the-unloved-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1989,
      "source": "https://www.abebooks.com/9780727817914/Unloved-Saul-John-0727817914/plp"
    },
    {
      "file": "john-saul-the-unloved-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1988,
      "source": "https://www.abebooks.com/9780553272615/Unloved-Saul-John-0553272616/plp"
    }
  ],
  "John Saul::Creature": [
    {
      "file": "john-saul-creature-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1989,
      "source": "https://www.abebooks.com/9780553053548/Creature-Saul-John-055305354X/plp"
    },
    {
      "file": "john-saul-creature-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1990,
      "source": "https://www.abebooks.com/9780553284114/Creature-Saul-John-0553284118/plp"
    }
  ],
  "John Saul::Second Child": [
    {
      "file": "john-saul-second-child-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1990,
      "source": "https://www.abebooks.com/9780553058772/Second-Child-Saul-John-0553058770/plp"
    },
    {
      "file": "john-saul-second-child-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1991,
      "source": "https://www.abebooks.com/9780553287306/Second-Child-Saul-John-0553287303/plp"
    }
  ],
  "John Saul::Sleepwalk": [
    {
      "file": "john-saul-sleepwalk-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1992,
      "source": "https://www.abebooks.com/9781850180944/Sleepwalk-Saul-John-1850180946/plp"
    },
    {
      "file": "john-saul-sleepwalk-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1990,
      "source": "https://www.picclickimg.com/Qw8AAOSwq7NfDUG-/Sleepwalk-by-Saul-John-Hardback-Book-The-Fast.webp"
    }
  ],
  "John Saul::Darkness": [
    {
      "file": "john-saul-darkness-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1991,
      "source": "https://www.abebooks.com/9780553073737/Darkness-Saul-John-0553073737/plp"
    },
    {
      "file": "john-saul-darkness-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1992,
      "source": "https://www.abebooks.com/9780553297268/Darkness-Saul-John-0553297260/plp"
    }
  ],
  "John Saul::Shadows": [
    {
      "file": "john-saul-shadows-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1992,
      "source": "https://www.publishersweekly.com/9780553074741"
    },
    {
      "file": "john-saul-shadows-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1993,
      "source": "https://www.abebooks.com/9780553560275/Shadows-Saul-John-0553560271/plp"
    }
  ],
  "John Saul::Guardian": [
    {
      "file": "john-saul-guardian-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1993,
      "source": "https://www.publishersweekly.com/9780449908624"
    },
    {
      "file": "john-saul-guardian-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1994,
      "source": "https://www.abebooks.com/9780449223048/Guardian-Saul-John-0449223043/plp"
    }
  ],
  "John Saul::The Homing": [
    {
      "file": "john-saul-the-homing-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1994,
      "source": "https://www.abebooks.com/9780449908631/Homing-Saul-John-0449908631/plp"
    },
    {
      "file": "john-saul-the-homing-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1995,
      "source": "https://www.abebooks.com/9780449223796/Homing-Saul-John-0449223795/plp"
    }
  ],
  "John Saul::Black Lightning": [
    {
      "file": "john-saul-black-lightning-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1995,
      "source": "https://www.abebooks.com/9780449908648/Black-Lightning-Saul-John-044990864X/plp"
    },
    {
      "file": "john-saul-black-lightning-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1996,
      "source": "https://www.abebooks.com/9780449225042/Black-Lightning-Saul-John-0449225046/plp"
    }
  ],
  "John Saul::The Presence": [
    {
      "file": "john-saul-the-presence-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1997,
      "source": "https://www.bookstellyouwhy.com/pages/books/31224/john-saul/the-presence-1st-edition-1st-printing"
    },
    {
      "file": "john-saul-the-presence-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1998,
      "source": "https://www.abebooks.com/9780449002414/Presence-Saul-John-0449002411/plp"
    }
  ],
  "John Saul::The Blackstone Chronicles": [
    {
      "file": "john-saul-the-blackstone-chronicles-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1997,
      "source": "https://www.isfdb.org/cgi-bin/title.cgi?27445"
    },
    {
      "file": "john-saul-the-blackstone-chronicles-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1998,
      "source": "https://www.penguinrandomhouse.com/books/160952/the-blackstone-chronicles-by-john-saul/"
    }
  ],
  "John Saul::The Right Hand of Evil": [
    {
      "file": "john-saul-the-right-hand-of-evil-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1999,
      "source": "https://www.publishersweekly.com/9780345433169"
    },
    {
      "file": "john-saul-the-right-hand-of-evil-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 2000,
      "source": "https://www.penguinrandomhouse.com/books/160958/the-right-hand-of-evil-by-john-saul/"
    }
  ],
  "John Saul::Nightshade": [
    {
      "file": "john-saul-nightshade-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 2000,
      "source": "https://www.abebooks.com/9780345433299/Nightshade-Saul-John-0345433297/plp"
    },
    {
      "file": "john-saul-nightshade-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 2001,
      "source": "https://www.penguinrandomhouse.com/books/160944/nightshade-by-john-saul/"
    }
  ],
  "John Saul::The Manhattan Hunt Club": [
    {
      "file": "john-saul-the-manhattan-hunt-club-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 2001,
      "source": "https://www.publishersweekly.com/9780345433305"
    },
    {
      "file": "john-saul-the-manhattan-hunt-club-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 2002,
      "source": "https://www.penguinrandomhouse.com/books/160956/the-manhattan-hunt-club-by-john-saul/"
    }
  ],
  "John Saul::Midnight Voices": [
    {
      "file": "john-saul-midnight-voices-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 2002,
      "source": "https://www.abebooks.com/9780345433312/Midnight-Voices-Saul-John-0345433319/plp"
    },
    {
      "file": "john-saul-midnight-voices-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 2003,
      "source": "https://www.penguinrandomhouse.com/books/160942/midnight-voices-by-john-saul/"
    }
  ],
  "John Saul::Black Creek Crossing": [
    {
      "file": "john-saul-black-creek-crossing-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 2004,
      "source": "https://www.abebooks.com/9780345433329/Black-Creek-Crossing-Saul-John-0345433327/plp"
    },
    {
      "file": "john-saul-black-creek-crossing-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 2005,
      "source": "https://www.abebooks.com/9780449006542/Black-Creek-Crossing-Saul-John-0449006549/plp"
    }
  ],
  "John Saul::Perfect Nightmare": [
    {
      "file": "john-saul-perfect-nightmare-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 2005,
      "source": "https://www.publishersweekly.com/9780345467317"
    },
    {
      "file": "john-saul-perfect-nightmare-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 2006,
      "source": "https://www.penguinrandomhouse.com/books/160945/perfect-nightmare-by-john-saul/"
    }
  ],
  "John Saul::In the Dark of the Night": [
    {
      "file": "john-saul-in-the-dark-of-the-night-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 2006,
      "source": "https://www.abebooks.com/9780345487018/Dark-Night-Saul-John-034548701X/plp"
    },
    {
      "file": "john-saul-in-the-dark-of-the-night-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 2007,
      "source": "https://www.penguinrandomhouse.com/books/160937/in-the-dark-of-the-night-by-john-saul/"
    }
  ],
  "John Saul::The Devil's Labyrinth": [
    {
      "file": "john-saul-the-devils-labyrinth-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 2007,
      "source": "https://www.publishersweekly.com/9780345487032"
    },
    {
      "file": "john-saul-the-devils-labyrinth-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 2008,
      "source": "https://www.abebooks.com/9780345487049/Devils-Labyrinth-Saul-John-0345487044/plp"
    }
  ],
  "John Saul::Faces of Fear": [
    {
      "file": "john-saul-faces-of-fear-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 2008,
      "source": "https://www.publishersweekly.com/9780345487056"
    },
    {
      "file": "john-saul-faces-of-fear-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 2009,
      "source": "https://www.penguinrandomhouse.com/books/160932/faces-of-fear-by-john-saul/"
    }
  ],
  "John Saul::House of Reckoning": [
 {
  "file": "john-saul-house-of-reckoning-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2009,
  "source": "https://www.publishersweekly.com/9780345514240"
 },
 {
  "file": "john-saul-house-of-reckoning-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2010,
  "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345514257"
 }
],
  "Arthur Hailey::Flight into Danger": [
    {
      "file": "arthur-hailey-flight-into-danger-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1958,
      "source": "https://www.abebooks.com/book-search/title/flight-into-danger/author/arthur-hailey/"
    },
    {
      "file": "arthur-hailey-flight-into-danger-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1960,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=22842188514"
    }
  ],
  "Arthur Herzog III::Smoking and the Public Interest": [
    {
      "file": "arthur-herzog-iii-smoking-and-the-public-interest-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1963,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=16891678608"
    }
  ],
  "Arthur Herzog III::The War-Peace Establishment": [
    {
      "file": "arthur-herzog-iii-the-war-peace-establishment-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1965,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=841531409"
    },
    {
      "file": "arthur-herzog-iii-the-war-peace-establishment-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2003,
      "source": "https://www.abebooks.com/9780595277612/plp"
    }
  ],
  "Arthur Herzog III::The Church Trap": [
    {
      "file": "arthur-herzog-iii-the-church-trap-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2003,
      "source": "https://www.abebooks.com/9780595276110/plp"
    }
  ],
  "Arthur Herzog III::McCarthy for President": [
    {
      "file": "arthur-herzog-iii-mccarthy-for-president-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1969,
      "source": "https://www.abebooks.com/9780670464267/plp"
    },
    {
      "file": "arthur-herzog-iii-mccarthy-for-president-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2003,
      "source": "https://www.abebooks.com/9780595271474/plp"
    }
  ],
  "Arthur Herzog III::The B.S. Factor": [
    {
      "file": "arthur-herzog-iii-the-b-s-factor-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1973,
      "source": "https://www.abebooks.com/9780671214668/plp"
    },
    {
      "file": "arthur-herzog-iii-the-b-s-factor-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1974,
      "source": "https://www.abebooks.com/9780140038232/plp"
    }
  ],
  "Arthur Herzog III::Vesco": [
    {
      "file": "arthur-herzog-iii-vesco-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1987,
      "source": "https://www.abebooks.com/9780385241765/plp"
    },
    {
      "file": "arthur-herzog-iii-vesco-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2003,
      "source": "https://www.abebooks.com/9780595272099/plp"
    }
  ],
  "Arthur Herzog III::The Woodchipper Murder": [
    {
      "file": "arthur-herzog-iii-the-woodchipper-murder-hardcover.jpg",
      "format": "hardcover",
      "label": "Hardcover",
      "year": 1989,
      "source": "https://www.abebooks.com/9780805007532/plp"
    },
    {
      "file": "arthur-herzog-iii-the-woodchipper-murder-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1990,
      "source": "https://www.abebooks.com/9780821731133/plp"
    }
  ],
  "Arthur Herzog III::17 Days: The Katie Beers Story": [
    {
      "file": "arthur-herzog-iii-17-days-paperback.jpg",
      "format": "paperback",
      "label": "Mass Market",
      "year": 1993,
      "source": "https://www.abebooks.com/9780061007236/plp"
    }
  ],
  "Arthur Herzog III::A Murder in Our Town": [
    {
      "file": "arthur-herzog-iii-a-murder-in-our-town-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2004,
      "source": "https://www.abebooks.com/9780595327833/plp"
    }
  ],
  "Arthur Herzog III::Body Parts": [
    {
      "file": "arthur-herzog-iii-body-parts-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2005,
      "source": "https://www.abebooks.com/9780595345358/plp"
    }
  ],
  "Arthur Herzog III::The Third State": [
    {
      "file": "arthur-herzog-iii-the-third-state-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2005,
      "source": "https://www.abebooks.com/9780595372276/plp"
    }
  ],
  "Arthur Herzog III::Beyond Sci-Fi": [
    {
      "file": "arthur-herzog-iii-beyond-sci-fi-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2007,
      "source": "https://www.abebooks.com/9780595456080/plp"
    }
  ],
  "Arthur Herzog III::The Edge of Reality": [
    {
      "file": "arthur-herzog-iii-the-edge-of-reality-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 2014,
      "source": "https://www.abebooks.com/9781505647167/plp"
    }
  ],
  "Frank Herbert::Songs of Muad'Dib": [
    {
      "file": "frank-herbert-songs-of-muaddib-paperback.jpg",
      "format": "paperback",
      "label": "Trade",
      "year": 1992,
      "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31961356552"
    }
  ],
  "Michael Crichton::Odds On": [
      {
          "file": "michael-crichton-odds-on-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1966,
          "source": "https://en.wikipedia.org/wiki/Odds_On"
      },
      {
          "file": "michael-crichton-odds-on-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2023,
          "source": "https://www.blackstonepublishing.com/products/book-fxy3"
      }
  ],
  "Michael Crichton::Scratch One": [
      {
          "file": "michael-crichton-scratch-one-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1967,
          "source": "https://en.wikipedia.org/wiki/Scratch_One"
      },
      {
          "file": "michael-crichton-scratch-one-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2023,
          "source": "https://www.blackstonepublishing.com/products/book-fxxz"
      }
  ],
  "Michael Crichton::Easy Go": [
      {
          "file": "michael-crichton-easy-go-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1968,
          "source": "https://en.wikipedia.org/wiki/Easy_Go_(novel)"
      },
      {
          "file": "michael-crichton-easy-go-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2023,
          "source": "https://www.blackstonepublishing.com/products/book-fxy0"
      }
  ],
  "Michael Crichton::A Case of Need": [
      {
          "file": "michael-crichton-a-case-of-need-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1969,
          "source": "Scott's copy"
      },
      {
          "file": "michael-crichton-a-case-of-need-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1968,
          "source": "https://en.wikipedia.org/wiki/A_Case_of_Need"
      }
  ],
  "Michael Crichton::Zero Cool": [
      {
          "file": "michael-crichton-zero-cool-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1969,
          "source": "https://en.wikipedia.org/wiki/Zero_Cool"
      },
      {
          "file": "michael-crichton-zero-cool-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2023,
          "source": "https://www.blackstonepublishing.com/products/book-fxy5"
      }
  ],
  "Michael Crichton::The Andromeda Strain": [
      {
          "file": "michael-crichton-the-andromeda-strain-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1969,
          "source": "https://www.abebooks.com/9780394415257/plp"
      },
      {
          "file": "michael-crichton-the-andromeda-strain-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1970,
          "source": "https://myreadingvintage.com/products/the-andromeda-strain-a-novel-by-michael-crichton-1970-paperback"
      }
  ],
  "Michael Crichton::The Venom Business": [
      {
          "file": "michael-crichton-the-venom-business-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1970,
          "source": "Scott's copy"
      },
      {
          "file": "michael-crichton-the-venom-business-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1969,
          "source": "https://en.wikipedia.org/wiki/The_Venom_Business"
      }
  ],
  "Michael Crichton::Drug of Choice": [
      {
          "file": "michael-crichton-drug-of-choice-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1970,
          "source": "https://en.wikipedia.org/wiki/Drug_of_Choice"
      },
      {
          "file": "michael-crichton-drug-of-choice-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2023,
          "source": "https://www.blackstonepublishing.com/products/book-fxy6"
      }
  ],
  "Michael Crichton::Grave Descend": [
      {
          "file": "michael-crichton-grave-descend-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1970,
          "source": "https://en.wikipedia.org/wiki/Grave_Descend"
      },
      {
          "file": "michael-crichton-grave-descend-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2023,
          "source": "https://www.blackstonepublishing.com/products/book-fxy1"
      }
  ],
  "Michael Crichton::Five Patients": [
      {
          "file": "michael-crichton-five-patients-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1970,
          "source": "https://www.abebooks.com/9780394425089/plp"
      },
      {
          "file": "michael-crichton-five-patients-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1971,
          "source": "https://asylumbookstore.com/products/five-patients-vintage-paperback-by-michael-crichton"
      }
  ],
  "Michael Crichton::Dealing": [
      {
          "file": "michael-crichton-dealing-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1972,
          "source": "Scott's copy"
      },
      {
          "file": "michael-crichton-dealing-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1971,
          "source": "https://www.abebooks.com/9780394421685/plp"
      }
  ],
  "Michael Crichton::Binary": [
      {
          "file": "michael-crichton-binary-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1972,
          "source": "https://picclick.co.uk/3-BOOK-LOT-Zero-Cool-Michael-Crichton-John-Lange-225890703826.html"
      },
      {
          "file": "michael-crichton-binary-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1973,
          "source": "https://www.abebooks.com/first-edition/Binary-First-PB-Edition-pseudonym-Michael/31717586766/bd"
      }
  ],
  "Michael Crichton::The Terminal Man": [
      {
          "file": "michael-crichton-the-terminal-man-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1972,
          "source": "https://www.abebooks.com/9780394447685/plp"
      },
      {
          "file": "michael-crichton-the-terminal-man-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1973,
          "source": "https://www.isfdb.org/wiki/images/2/2d/THTRMNLMNC1973.jpg"
      }
  ],
  "Michael Crichton::Westworld": [
      {
          "file": "michael-crichton-westworld-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1974,
          "source": "https://www.abebooks.com/9780553084412/plp"
      }
  ],
  "Michael Crichton::The Great Train Robbery": [
      {
          "file": "michael-crichton-the-great-train-robbery-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1975,
          "source": "https://www.parigibooks.com/advSearchResults.php?authorField=Michael+Crichton&action=search"
      },
      {
          "file": "michael-crichton-the-great-train-robbery-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1976,
          "source": "https://www.abebooks.com/9780553024247/plp"
      }
  ],
  "Michael Crichton::Eaters of the Dead": [
      {
          "file": "michael-crichton-eaters-of-the-dead-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1976,
          "source": "https://en.wikipedia.org/wiki/Eaters_of_the_Dead"
      },
      {
          "file": "michael-crichton-eaters-of-the-dead-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1977,
          "source": "https://www.abebooks.com/9780553102374/plp"
      }
  ],
  "Michael Crichton::Jasper Johns": [
      {
          "file": "michael-crichton-jasper-johns-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1977,
          "source": "https://baseec-img-mng.akamaized.net/images/item/origin/3cd47ec4909a2446d9c0a99346c3017d.jpg"
      },
      {
          "file": "michael-crichton-jasper-johns-paperback.jpg",
          "format": "paperback",
          "label": "Trade",
          "year": 1977,
          "source": "https://s1.img.bidsquare.com/item/m/3515/35155233.jpeg"
      }
  ],
  "Michael Crichton::Congo": [
      {
          "file": "michael-crichton-congo-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1980,
          "source": "https://www.abebooks.com/9780394513922/plp"
      },
      {
          "file": "michael-crichton-congo-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1981,
          "source": "https://www.isfdb.org/cgi-bin/pl.cgi?238505"
      }
  ],
  "Michael Crichton::Electronic Life": [
      {
          "file": "michael-crichton-electronic-life-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1983,
          "source": "https://www.goodreads.com/book/show/341780.Electronic_Life"
      },
      {
          "file": "michael-crichton-electronic-life-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1983,
          "source": "https://www.abebooks.com/9780345317398/plp"
      }
  ],
  "Michael Crichton::Sphere": [
      {
          "file": "michael-crichton-sphere-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1987,
          "source": "https://isfdb.stoecker.eu/images/e/ed/BKTG074.jpg"
      },
      {
          "file": "michael-crichton-sphere-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1988,
          "source": "https://isfdb.stoecker.eu/images/7/78/BKTG00706.jpg"
      }
  ],
  "Michael Crichton::Travels": [
      {
          "file": "michael-crichton-travels-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1988,
          "source": "https://isfdb.stoecker.eu/images/4/4b/TRVLSWVNKH1988.jpg"
      },
      {
          "file": "michael-crichton-travels-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1989,
          "source": "https://isfdb.stoecker.eu/images/f/f7/TRVLSHTSBN1989.jpg"
      }
  ],
  "Michael Crichton::Jurassic Park": [
      {
          "file": "michael-crichton-jurassic-park-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1990,
          "source": "https://isfdb.stoecker.eu/images/3/38/JRSSCPRK1990.jpg"
      },
      {
          "file": "michael-crichton-jurassic-park-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1991,
          "source": "https://isfdb.stoecker.eu/images/4/4a/JRSSCPRKVH1991.jpg"
      }
  ],
  "Michael Crichton::Rising Sun": [
      {
          "file": "michael-crichton-rising-sun-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1992,
          "source": "https://isfdb.stoecker.eu/images/a/a3/RSNGSNMXSZ1992.jpg"
      },
      {
          "file": "michael-crichton-rising-sun-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1993,
          "source": "https://isfdb.stoecker.eu/images/8/8d/RSNGSNQKTH1993.jpg"
      }
  ],
  "Michael Crichton::Disclosure": [
      {
          "file": "michael-crichton-disclosure-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1994,
          "source": "https://isfdb.stoecker.eu/images/6/6f/DSCLSRMTVV1994.jpg"
      },
      {
          "file": "michael-crichton-disclosure-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1994,
          "source": "https://openlibrary.org/books/OL25638459M/Disclosure"
      }
  ],
  "Michael Crichton::The Lost World": [
      {
          "file": "michael-crichton-the-lost-world-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1995,
          "source": "https://isfdb.stoecker.eu/images/4/4c/TLSTWRL1996.jpg"
      },
      {
          "file": "michael-crichton-the-lost-world-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1996,
          "source": "https://isfdb.stoecker.eu/images/3/3c/BKTG00701.jpg"
      }
  ],
  "Michael Crichton::Airframe": [
      {
          "file": "michael-crichton-airframe-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1996,
          "source": "https://isfdb.stoecker.eu/downloads/images-eu.ssl-images-amazon.com/images/I/51BDNYPCPTL.jpg"
      },
      {
          "file": "michael-crichton-airframe-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 1997,
          "source": "https://isfdb.stoecker.eu/downloads/images-eu.ssl-images-amazon.com/images/I/51MMZIElCFL.jpg"
      }
  ],
  "Michael Crichton::Twister": [
      {
          "file": "michael-crichton-twister-paperback.jpg",
          "format": "paperback",
          "label": "Trade",
          "year": 1996,
          "source": "https://www.abebooks.com/9780345408331/plp"
      }
  ],
  "Michael Crichton::Timeline": [
      {
          "file": "michael-crichton-timeline-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1999,
          "source": "https://isfdb.stoecker.eu/downloads/images-eu.ssl-images-amazon.com/images/I/51yFYlfRPBL.jpg"
      },
      {
          "file": "michael-crichton-timeline-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 2000,
          "source": "https://isfdb.stoecker.eu/downloads/images-eu.ssl-images-amazon.com/images/P/0345417623.jpg"
      }
  ],
  "Michael Crichton::Prey": [
      {
          "file": "michael-crichton-prey-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2002,
          "source": "https://www.abebooks.com/9780066214122/plp"
      },
      {
          "file": "michael-crichton-prey-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 2003,
          "source": "https://www.abebooks.com/9780061015724/plp"
      }
  ],
  "Michael Crichton::State of Fear": [
      {
          "file": "michael-crichton-state-of-fear-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2004,
          "source": "https://images.pangobooks.com/images/c5f7f567-af2e-4569-88d5-314e467bf45f?width=800&quality=85&crop=1%3A1"
      },
      {
          "file": "michael-crichton-state-of-fear-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 2005,
          "source": "https://www.picclickimg.com/E-YAAOSw5nRl4jGt/State-of-Fear-by-Michael-Crichton-2005-Mass.webp"
      }
  ],
  "Michael Crichton::Next": [
      {
          "file": "michael-crichton-next-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2006,
          "source": "https://i.etsystatic.com/27804919/r/il/be0ba7/6790031818/il_794xN.6790031818_l02z.jpg"
      },
      {
          "file": "michael-crichton-next-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 2007,
          "source": "https://www.abebooks.com/9780060873165/plp"
      }
  ],
  "Michael Crichton::Pirate Latitudes": [
      {
          "file": "michael-crichton-pirate-latitudes-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2009,
          "source": "https://www.abebooks.com/9780061929373/plp"
      },
      {
          "file": "michael-crichton-pirate-latitudes-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 2010,
          "source": "https://www.abebooks.com/9780061929380/plp"
      }
  ],
  "Michael Crichton::Micro": [
      {
          "file": "michael-crichton-micro-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2011,
          "source": "https://www.studioremarkable.com/wp-content/uploads/2012/05/Micro-by-Michael-Crichton-Cover-678x1024.jpg"
      },
      {
          "file": "michael-crichton-micro-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 2012,
          "source": "https://www.abebooks.com/9780060873172/plp"
      }
  ],
  "Michael Crichton::Dragon Teeth": [
      {
          "file": "michael-crichton-dragon-teeth-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2017,
          "source": "https://www.abebooks.com/9780062473356/plp"
      },
      {
          "file": "michael-crichton-dragon-teeth-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 2017,
          "source": "https://www.abebooks.com/9780062473363/plp"
      }
  ],
  "Michael Crichton::The Andromeda Evolution": [
      {
          "file": "michael-crichton-the-andromeda-evolution-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2019,
          "source": "https://www.abebooks.com/9780062473271/plp"
      },
      {
          "file": "michael-crichton-the-andromeda-evolution-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "year": 2020,
          "source": "https://books.google.com/books?vid=ISBN9780062473349"
      }
  ],
  "Michael Crichton::Eruption": [
      {
          "file": "michael-crichton-eruption-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2024,
          "source": "https://www.abebooks.com/9780316565073/plp"
      },
      {
          "file": "michael-crichton-eruption-paperback.jpg",
          "format": "paperback",
          "label": "Trade",
          "year": 2025,
          "source": "https://www.abebooks.com/9781538743157/plp"
      }
  ],
  "Michael Crichton::A Murder in Hollywood": [
      {
          "file": "michael-crichton-a-murder-in-hollywood-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "year": 2026,
          "source": "https://books.google.com/books?vid=ISBN9798212514309"
      }
  ],
  "Robert Byrne::Writing Rackets": [
        {
              "file": "robert-byrne-writing-rackets-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1969,
              "source": "https://www.abebooks.com/9780818400957/Writing-Rackets-Byrne-Robert-L-0818400951/plp"
        }
  ],
  "Robert Byrne::Memories of a Non-Jewish Childhood": [
        {
              "file": "robert-byrne-memories-of-a-non-jewish-childhood-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1970,
              "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31648856723"
        },
        {
              "file": "robert-byrne-memories-of-a-non-jewish-childhood-paperback.jpg",
              "format": "paperback",
              "label": "Mass Market",
              "year": 1972,
              "source": "https://www.abebooks.com/9780451049223/Memories-Non-Jewish-Childhood-Byrne-Robert-0451049225/plp"
        }
  ],
  "Robert Byrne::McGoorty: The Story of a Billiard Bum": [
        {
              "file": "robert-byrne-mcgoorty-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1972,
              "source": "https://www.abebooks.com/first-edition/McGoorty-story-billiard-bum-Robert-Byrne/31866068637/bd"
        },
        {
              "file": "robert-byrne-mcgoorty-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "year": 1984,
              "source": "https://www.abebooks.co.uk/9780806509259/McGoorty-Billiard-Hustlers-Life-Danny-0806509252/plp"
        }
  ],
  "Robert Byrne::Mrs. Byrne's Dictionary of Unusual, Obscure, and Preposterous Words": [
        {
              "file": "robert-byrne-mrs-byrnes-dictionary-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1974,
              "source": "https://poshmark.com/listing/Mrs-Byrne-s-Dictionary-by-Josefa-Heifetz-Hardcover-6b1a396195154f1dab090cd8"
        },
        {
              "file": "robert-byrne-mrs-byrnes-dictionary-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "year": 1976,
              "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32507765055"
        }
  ],
  "Robert Byrne::The Tunnel": [
        {
              "file": "robert-byrne-the-tunnel-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1977,
              "source": "https://www.abebooks.com/first-edition/Tunnel-Byrne-Robert-Harcourt-Brace-Jovanovich/31672290532/bd"
        },
        {
              "file": "robert-byrne-the-tunnel-paperback.jpg",
              "format": "paperback",
              "label": "Mass Market",
              "year": 1979,
              "source": "https://www.abebooks.com/9780440186090/Tunnel-Robert-Byrne-0440186099/plp"
        }
  ],
  "Robert Byrne::Byrne's Standard Book of Pool and Billiards": [
        {
              "file": "robert-byrne-byrnes-standard-book-of-pool-and-billiards-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1978,
              "source": "https://thecarycollection.com/collections/rare-books-billiards/gaming"
        }
  ],
  "Robert Byrne::The Dam": [
        {
              "file": "robert-byrne-the-dam-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1981,
              "source": "https://www.abebooks.com/9780689111235/Dam-Byrne-Robert-0689111231/plp"
        },
        {
              "file": "robert-byrne-the-dam-paperback.jpg",
              "format": "paperback",
              "label": "Mass Market",
              "year": 1982,
              "source": "https://openlibrary.org/books/OL7501436M/The_Dam"
        }
  ],
  "Robert Byrne::Always a Catholic": [
        {
              "file": "robert-byrne-always-a-catholic-paperback.jpg",
              "format": "paperback",
              "label": "Mass Market",
              "year": 1981,
              "source": "https://www.thriftbooks.com/w/always-a-catholic_robert-byrne/785762/"
        }
  ],
  "Robert Byrne::Byrne's Treasury of Trick Shots in Pool and Billiards": [
        {
              "file": "robert-byrne-byrnes-treasury-of-trick-shots-in-pool-and-billiards-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1982,
              "source": "https://www.abebooks.com/products/isbn/9780151152247"
        },
        {
              "file": "robert-byrne-byrnes-treasury-of-trick-shots-in-pool-and-billiards-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "year": 1983,
              "source": "https://www.biblio.com/book/byrnes-treasury-trick-shots-pool-billiards/d/624134499"
        }
  ],
  "Robert Byrne::The 637 Best Things Anybody Ever Said": [
        {
              "file": "robert-byrne-the-637-best-things-anybody-ever-said-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1982,
              "source": "https://www.abebooks.com/9780689113000/637-Best-Things-Said-Byrne-0689113005/plp"
        },
        {
              "file": "robert-byrne-the-637-best-things-anybody-ever-said-paperback.jpg",
              "format": "paperback",
              "label": "Mass Market",
              "year": 1983,
              "source": "https://www.betterworldbooks.com/product/detail/637-best-things-anybody-ever-said-9780449203750"
        }
  ],
  "Robert Byrne::Cat Scan": [
        {
              "file": "robert-byrne-cat-scan-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1983,
              "source": "https://blackwells.co.uk/bookshop/product/Cat-Scan-by-Robert-Byrne-Teressa-Skelton-Missy-Camp-Dizick/9780689113901"
        },
        {
              "file": "robert-byrne-cat-scan-paperback.jpg",
              "format": "paperback",
              "label": "Mass Market",
              "year": 1984,
              "source": "https://www.abebooks.com/first-edition/CAT-SCAN-Best-Literature-Cats-Byrne/66894285/bd"
        }
  ],
  "Robert Byrne::Skyscraper": [
        {
              "file": "robert-byrne-skyscraper-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1984,
              "source": "https://www.abebooks.co.uk/9780689114304/Skyscraper-Byrne-Robert-0689114303/plp"
        },
        {
              "file": "robert-byrne-skyscraper-paperback.jpg",
              "format": "paperback",
              "label": "Mass Market",
              "year": 1985,
              "source": "https://blackwells.co.uk/bookshop/product/Skyscraper-by-Robert-Byrne/9780451135575"
        }
  ],
  "Robert Byrne::The Other 637 Best Things Anybody Ever Said": [
        {
              "file": "robert-byrne-the-other-637-best-things-anybody-ever-said-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1984,
              "source": "https://www.abebooks.com/9780689114724/637-Best-Things-Said-Byrne-0689114729/plp"
        },
        {
              "file": "robert-byrne-the-other-637-best-things-anybody-ever-said-paperback.jpg",
              "format": "paperback",
              "label": "Mass Market",
              "year": 1985,
              "source": "https://www.abebooks.com/9780449207628/637-Best-Things-Said-Byrne-0449207625/plp"
        }
  ],
  "Robert Byrne::The Third 637 Best Things Anybody Ever Said": [
        {
              "file": "robert-byrne-the-third-637-best-things-anybody-ever-said-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1986,
              "source": "https://www.abebooks.com/9780689118227/THIRD-POSSIBLY-BEST-637-THINGS-0689118228/plp"
        },
        {
              "file": "robert-byrne-the-third-637-best-things-anybody-ever-said-paperback.jpg",
              "format": "paperback",
              "label": "Mass Market",
              "year": 1987,
              "source": "https://openlibrary.org/books/OL7566133M/Third_and_Possibly_the_Best_637_Best_Things_Anybody_Ever_Said"
        }
  ],
  "Robert Byrne::Mannequin": [
        {
              "file": "robert-byrne-mannequin-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1988,
              "source": "https://www.abebooks.com/9780689118364/Mannequin-Byrne-Robert-0689118368/plp"
        }
  ],
  "Robert Byrne::Every Day Is Father's Day": [
        {
              "file": "robert-byrne-every-day-is-fathers-day-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1989,
              "source": "https://www.abebooks.com/first-edition/Day-Fathers-Best-Things-Said-Dear/22586125995/bd"
        },
        {
              "file": "robert-byrne-every-day-is-fathers-day-paperback.jpg",
              "format": "paperback",
              "label": "Mass Market",
              "year": 1990,
              "source": "https://www.betterworldbooks.com/product/detail/every-day-is-father-s-day-the-best-things-ever-said-about-dear-old-dad-9780449218228"
        }
  ],
  "Robert Byrne::The Fourth 637 Best Things Anybody Ever Said": [
        {
              "file": "robert-byrne-the-fourth-637-best-things-anybody-ever-said-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1990,
              "source": "https://www.abebooks.com/9780689121005/Fourth-Far-Recent-637-Best-0689121008/plp"
        }
  ],
  "Robert Byrne::Byrne's Advanced Technique in Pool and Billiards": [
        {
              "file": "robert-byrne-byrnes-advanced-technique-in-pool-and-billiards-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1990,
              "source": "https://www.betterworldbooks.com/product/detail/byrne-s-advanced-technique-in-pool-and-billiards-9780151152223"
        },
        {
              "file": "robert-byrne-byrnes-advanced-technique-in-pool-and-billiards-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "year": 1990,
              "source": "https://www.harpercollins.com/products/byrnes-advanced-technique-in-pool-and-billiards-robert-byrne"
        }
  ],
  "Robert Byrne::The Fifth 637 Best Things Anybody Ever Said": [
        {
              "file": "robert-byrne-the-fifth-637-best-things-anybody-ever-said-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1993,
              "source": "https://iucat.iu.edu/catalog/11684022"
        },
        {
              "file": "robert-byrne-the-fifth-637-best-things-anybody-ever-said-paperback.jpg",
              "format": "paperback",
              "label": "Mass Market",
              "year": 1994,
              "source": "https://openlibrary.org/books/OL24971213M/The_Fifth_and_far_finer_than_the_first_four_637_best_things_anybody_ever_said"
        }
  ],
  "Robert Byrne::Thrill": [
        {
              "file": "robert-byrne-thrill-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1995,
              "source": "https://www.abebooks.com/9780786701995/Thrill-Byrne-Robert-0786701994/plp"
        }
  ],
  "Robert Byrne::Byrne's Book of Great Pool Stories": [
        {
              "file": "robert-byrne-byrnes-book-of-great-pool-stories-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "year": 1995,
              "source": "https://www.biblio.com/book/byrnes-book-great-pool-stories-byrne/d/931933370"
        }
  ],
  "Robert Byrne::Byrne's Wonderful World of Pool and Billiards": [
        {
              "file": "robert-byrne-byrnes-wonderful-world-of-pool-and-billiards-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1996,
              "source": "https://www.abebooks.com/9780151001668/Byrnes-Wonderful-World-Pool-Billiards-0151001669/plp"
        },
        {
              "file": "robert-byrne-byrnes-wonderful-world-of-pool-and-billiards-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "year": 1996,
              "source": "https://www.abebooks.com/9780156002226/Byrnes-Wonderful-World-Pool-Billiards-0156002221/plp"
        }
  ],
  "Robert Byrne::Byrne's New Standard Book of Pool and Billiards": [
        {
              "file": "robert-byrne-byrnes-new-standard-book-of-pool-and-billiards-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "year": 1998,
              "source": "https://www.harpercollins.com/products/byrnes-new-standard-book-of-pool-and-billiards-robert-byrne"
        },
        {
              "file": "robert-byrne-byrnes-new-standard-book-of-pool-and-billiards-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "year": 1998,
              "source": "https://www.harpercollins.com/products/byrnes-new-standard-book-of-pool-and-billiards-robert-byrne"
        }
  ],
  "Robert Byrne::Byrne's Complete Book of Pool Shots": [
        {
              "file": "robert-byrne-byrnes-complete-book-of-pool-shots-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "year": 2003,
              "source": "https://www.biblio.com/book/byrnes-complete-book-pool-shots-350/d/461401124"
        }
  ],
  "Robert Byrne::Behold My Shorts": [
        {
              "file": "robert-byrne-behold-my-shorts-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "year": 2009,
              "source": "https://forums.azbilliards.com/threads/we-all-lost-dear-friend-bob-byrne.441885/page-4"
        }
  ],
  "Robert Byrne::The 2,548 Wittiest Things Anybody Ever Said": [
        {
              "file": "robert-byrne-the-2548-wittiest-things-anybody-ever-said-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "year": 2012,
              "source": "https://www.simonandschuster.com/books/The-2-548-Wittiest-Things-Anybody-Ever-Said/Robert-Byrne/9781451648904"
        }
  ],
  "Dan Simmons::Song of Kali": [
      {
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1985,
          "file": "dan-simmons-song-of-kali-hardcover.jpg",
          "source": "https://upload.wikimedia.org/wikipedia/en/4/44/Song_of_Kali_bookcover.jpg"
      },
      {
          "format": "paperback",
          "label": "Mass Market",
          "year": 1986,
          "file": "dan-simmons-song-of-kali-paperback.jpg",
          "source": "https://nationalbookswap.com/pbs/xl/63/5663/9780812525663.jpg"
      }
  ],
  "Dan Simmons::Carrion Comfort": [
      {
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1989,
          "file": "dan-simmons-carrion-comfort-hardcover.jpg",
          "source": "https://upload.wikimedia.org/wikipedia/en/b/bb/Carrion_comfort_bookcover.jpg"
      },
      {
          "format": "paperback",
          "label": "Trade",
          "year": 1990,
          "file": "dan-simmons-carrion-comfort-paperback.jpg",
          "source": "https://rezised-images.knhbt.cz/880x880/72176846.webp"
      }
  ],
  "Dan Simmons::Hyperion": [
      {
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1989,
          "file": "dan-simmons-hyperion-hardcover.jpg",
          "source": "https://pictures.abebooks.com/isbn/9780385249492-us.jpg"
      }
  ],
  "Dan Simmons::Phases of Gravity": [
      {
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1990,
          "file": "dan-simmons-phases-of-gravity-hardcover.jpg",
          "source": "https://www.sandstonebooks.co.uk/shop/first-editions-fiction/phases-of-gravity"
      },
      {
          "format": "paperback",
          "label": "Mass Market",
          "year": 1989,
          "file": "dan-simmons-phases-of-gravity-paperback.jpg",
          "source": "https://pictures.abebooks.com/isbn/9780553277647-us.jpg"
      }
  ],
  "Dan Simmons::The Fall of Hyperion": [
      {
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1990,
          "file": "dan-simmons-the-fall-of-hyperion-hardcover.jpg",
          "source": "https://pictures.abebooks.com/isbn/9780385249508-us.jpg"
      }
  ],
  "Dan Simmons::Prayers to Broken Stones": [
      {
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1991,
          "file": "dan-simmons-prayers-to-broken-stones-hardcover.jpg",
          "source": "https://www.isfdb.org/cgi-bin/title.cgi?36907+2"
      }
  ],
  "Dan Simmons::Entropy's Bed at Midnight": [
      {
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1990,
          "file": "dan-simmons-entropys-bed-at-midnight-hardcover.jpg",
          "source": "https://www.isfdb.org/cgi-bin/title.cgi?14873"
      }
  ],
  "Dan Simmons::Summer of Night": [
      {
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1991,
          "file": "dan-simmons-summer-of-night-hardcover.jpg",
          "source": "https://www.isfdb.org/cgi-bin/title.cgi?1083"
      },
      {
          "format": "paperback",
          "label": "Trade",
          "year": 1991,
          "file": "dan-simmons-summer-of-night-paperback.jpg",
          "source": "https://www.abebooks.com/9780747279570/Summer-Night-Simmons-Dan-9780747273/plp"
      }
  ],
  "Dan Simmons::Going After the Rubber Chicken": [
      {
          "format": "paperback",
          "label": "Trade",
          "year": 1991,
          "file": "dan-simmons-going-after-the-rubber-chicken-paperback.jpg",
          "source": "https://capitolhillbooks-dc.cdn.bibliopolis.com/pictures/28879.jpg?auto=webp&v=1708702472"
      }
  ],
  "Dan Simmons::Children of the Night": [
      {
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1992,
          "file": "dan-simmons-children-of-the-night-hardcover.jpg",
          "source": "https://www.isfdb.org/cgi-bin/title.cgi?2246+1"
      }
  ],
  "Dan Simmons::The Hollow Man": [
      {
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1992,
          "file": "dan-simmons-the-hollow-man-hardcover.jpg",
          "source": "https://www.isfdb.org/cgi-bin/title.cgi?1771"
      }
  ],
  "Dan Simmons::Summer Sketches": [
      {
          "format": "hardcover",
          "label": "Hardcover",
          "year": 1992,
          "file": "dan-simmons-summer-sketches-hardcover.jpg",
          "source": "https://bookshopapocalypse.com/cdn/shop/files/summersketches-1.jpg?v=1765348840&width=533"
      }
  ],
  "Dan Simmons::Lovedeath": [
      {
          "file": "dan-simmons-lovedeath-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://pictures.abebooks.com/isbn/9780446517560-us.jpg",
          "year": 1993
      }
  ],
  "Dan Simmons::Fires of Eden": [
      {
          "file": "dan-simmons-fires-of-eden-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://isfdb.org/cgi-bin/title.cgi?1942",
          "year": 1994
      },
      {
          "file": "dan-simmons-fires-of-eden-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "source": "https://pictures.abebooks.com/isbn/9780747250050-us.jpg",
          "year": 1995
      }
  ],
  "Dan Simmons::Endymion": [
      {
          "file": "dan-simmons-endymion-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://pictures.abebooks.com/isbn/9780553100204-us.jpg",
          "year": 1996
      },
      {
          "file": "dan-simmons-endymion-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "source": "https://pictures.abebooks.com/isbn/9780747238263-uk.jpg",
          "year": 1996
      }
  ],
  "Dan Simmons::The Rise of Endymion": [
      {
          "file": "dan-simmons-the-rise-of-endymion-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f5/TheRiseOfEndymion%281stEd%29.jpg/250px-TheRiseOfEndymion%281stEd%29.jpg",
          "year": 1997
      },
      {
          "file": "dan-simmons-the-rise-of-endymion-paperback.jpg",
          "format": "paperback",
          "label": "Trade",
          "source": "https://pictures.abebooks.com/isbn/9780747276661-us.jpg",
          "year": 1997
      }
  ],
  "Dan Simmons::The Crook Factory": [
      {
          "file": "dan-simmons-the-crook-factory-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://pictures.abebooks.com/isbn/9780380973682-us.jpg",
          "year": 1999
      },
      {
          "file": "dan-simmons-the-crook-factory-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "source": "https://pictures.abebooks.com/isbn/9780380789177-us.jpg",
          "year": 2000
      }
  ],
  "Dan Simmons::Negative Spaces: Two Talks": [
      {
          "file": "dan-simmons-negative-spaces-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://rarebooksleuth.com/cdn/shop/files/IMG_1791_600x.png?v=1793639110",
          "year": 1999
      },
      {
          "file": "dan-simmons-negative-spaces-paperback.jpg",
          "format": "paperback",
          "label": "Trade",
          "source": "https://pictures.abebooks.com/isbn/9781892284396-us.jpg",
          "year": 1999
      }
  ],
  "Dan Simmons::Darwin's Blade": [
      {
          "file": "dan-simmons-darwins-blade-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://pictures.abebooks.com/isbn/9780380973699-us.jpg",
          "year": 2000
      },
      {
          "file": "dan-simmons-darwins-blade-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "source": "https://pictures.abebooks.com/isbn/9780380789184-us.jpg",
          "year": 2001
      }
  ],
  "Dan Simmons::Hardcase": [
      {
          "file": "dan-simmons-hardcase-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://pictures.abebooks.com/isbn/9780312274979-us.jpg",
          "year": 2001
      },
      {
          "file": "dan-simmons-hardcase-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "source": "https://pictures.abebooks.com/isbn/9780312980160-us.jpg",
          "year": 2002
      }
  ],
  "Dan Simmons::A Winter Haunting": [
      {
          "file": "dan-simmons-a-winter-haunting-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://www.isfdb.org/cgi-bin/title.cgi?22036",
          "year": 2002
      },
      {
          "file": "dan-simmons-a-winter-haunting-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "source": "https://pictures.abebooks.com/isbn/9780380817160-us.jpg",
          "year": 2003
      }
  ],
  "Dan Simmons::Worlds Enough & Time": [
      {
          "file": "dan-simmons-worlds-enough-and-time-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://pictures.abebooks.com/isbn/9781931081542-us.jpg",
          "year": 2002
      },
      {
          "file": "dan-simmons-worlds-enough-and-time-paperback.jpg",
          "format": "paperback",
          "label": "Trade",
          "source": "https://pictures.abebooks.com/isbn/9780060506049-us.jpg",
          "year": 2002
      }
  ],
  "Dan Simmons::Hard Freeze": [
      {
          "file": "dan-simmons-hard-freeze-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://pictures.abebooks.com/isbn/9780312278540-us.jpg",
          "year": 2002
      },
      {
          "file": "dan-simmons-hard-freeze-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "source": "https://pictures.abebooks.com/isbn/9780312989484-us.jpg",
          "year": 2003
      }
  ],
  "Dan Simmons::Hard as Nails": [
      {
          "file": "dan-simmons-hard-as-nails-hardcover.jpg",
          "format": "hardcover",
          "label": "Hardcover",
          "source": "https://pictures.abebooks.com/isbn/9780312305284-us.jpg",
          "year": 2003
      },
      {
          "file": "dan-simmons-hard-as-nails-paperback.jpg",
          "format": "paperback",
          "label": "Mass Market",
          "source": "https://pictures.abebooks.com/isbn/9780312994686-us.jpg",
          "year": 2004
      }
  ],
  "Dan Simmons::Ilium": [
        {
              "file": "dan-simmons-ilium-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "source": "https://upload.wikimedia.org/wikipedia/en/5/5e/Dan_Simmons_Ilium.jpg",
              "year": 2003
        },
        {
              "file": "dan-simmons-ilium-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "source": "https://pictures.abebooks.com/isbn/9780575072602-us.jpg",
              "year": 2003
        }
  ],
  "Dan Simmons::Olympos": [
        {
              "file": "dan-simmons-olympos-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "source": "https://upload.wikimedia.org/wikipedia/en/8/80/Dan_Simmons_Olympos.jpg",
              "year": 2005
        },
        {
              "file": "dan-simmons-olympos-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "source": "https://pictures.abebooks.com/isbn/9780575072626-us.jpg",
              "year": 2005
        }
  ],
  "Dan Simmons::The Terror": [
        {
              "file": "dan-simmons-the-terror-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "source": "https://upload.wikimedia.org/wikipedia/en/4/42/Terror_simmons.jpg",
              "year": 2007
        },
        {
              "file": "dan-simmons-the-terror-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "source": "https://pictures.abebooks.com/isbn/9780593057636-us.jpg",
              "year": 2007
        }
  ],
  "Dan Simmons::Muse of Fire": [
        {
              "file": "dan-simmons-muse-of-fire-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "source": "https://upload.wikimedia.org/wikipedia/en/1/12/Muse_of_Fire_bookcover.jpg",
              "year": 2008
        }
  ],
  "Dan Simmons::Drood": [
        {
              "file": "dan-simmons-drood-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "source": "https://upload.wikimedia.org/wikipedia/en/a/ab/Drood_bookcover.jpg",
              "year": 2009
        },
        {
              "file": "dan-simmons-drood-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "source": "https://pictures.abebooks.com/isbn/9781847247957-us.jpg",
              "year": 2009
        }
  ],
  "Dan Simmons::Black Hills": [
        {
              "file": "dan-simmons-black-hills-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "source": "https://pictures.abebooks.com/isbn/9780316006989-us.jpg",
              "year": 2010
        },
        {
              "file": "dan-simmons-black-hills-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "source": "https://pictures.abebooks.com/isbn/9781849160896-us.jpg",
              "year": 2010
        }
  ],
  "Dan Simmons::Flashback": [
        {
              "file": "dan-simmons-flashback-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "source": "https://pictures.abebooks.com/isbn/9780316006965-us.jpg",
              "year": 2011
        },
        {
              "file": "dan-simmons-flashback-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "source": "https://pictures.abebooks.com/isbn/9781780870953-us.jpg",
              "year": 2012
        }
  ],
  "Dan Simmons::The Guiding Nose of Ulfänt Banderōz": [
        {
              "file": "dan-simmons-the-guiding-nose-of-ulfant-banderoz-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "source": "https://cdn11.bigcommerce.com/s-65f8qukrjx/images/stencil/640w/products/6771/17228/Simmons_The_Guiding_Nose_of_Ulfant_Banderoz_cover__52029.1687451120.jpg?c=1",
              "year": 2013
        }
  ],
  "Dan Simmons::The Abominable": [
        {
              "file": "dan-simmons-the-abominable-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "source": "https://pictures.abebooks.com/isbn/9780751550283-us.jpg",
              "year": 2013
        },
        {
              "file": "dan-simmons-the-abominable-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "source": "https://pictures.abebooks.com/isbn/9780316198844-us.jpg",
              "year": 2014
        }
  ],
  "Dan Simmons::The Fifth Heart": [
        {
              "file": "dan-simmons-the-fifth-heart-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "source": "https://cdn.waterstones.com/bookjackets/large/9780/7515/9780751560954.jpg",
              "year": 2015
        },
        {
              "file": "dan-simmons-the-fifth-heart-paperback.jpg",
              "format": "paperback",
              "label": "Trade",
              "source": "https://pictures.abebooks.com/isbn/9780316198790-us.jpg",
              "year": 2015
        }
  ],
  "Dan Simmons::This Year's Class Picture": [
        {
              "file": "dan-simmons-this-years-class-picture-hardcover.jpg",
              "format": "hardcover",
              "label": "Hardcover",
              "source": "https://c2.bibtopia.com/h/284/543/1362543284.3.l.jpg",
              "year": 2016
        }
  ]
};
function firstEditionCovers(work) {
  return (bookCovers[work] || []).filter(photo =>
    ['hardcover','paperback'].includes(photo.format) &&
    Number.isInteger(photo.year) && (photo.source?.startsWith('https://') || photo.source === "Scott's copy") &&
    /^[a-z0-9][a-z0-9._-]*\.jpg$/i.test(photo.file || ''));
}
function coverLabel(photo) {
  return 'First Edition\n' + (photo.label || (photo.format==='hardcover'?'Hardcover':'Paperback'));
}
function renderCovers(target,work) {
  const photos=firstEditionCovers(work);
  target.replaceChildren();
  if(!photos.length){
    const pending=document.createElement('div');
    pending.className='cover';
    pending.textContent='Cover pending';
    target.append(pending);
  }
  for(const photo of photos){
    const group=document.createElement('div');
    const frame=document.createElement('div');
    frame.className='cover';
    const img=document.createElement('img');
    img.alt=(photo.detail || work.split('::')[1])+' — '+coverLabel(photo);
    img.loading='lazy';
    img.onerror=()=>{frame.textContent='Cover unavailable'};
    img.src='./first-editions/'+photo.file;
    frame.append(img);
    const caption=document.createElement('a');
    caption.className='cover-note';
    caption.textContent=coverLabel(photo);
    caption.href=photo.source?.startsWith('https://') ? photo.source : './first-editions/'+photo.file;
    caption.title=photo.detail || (photo.source === "Scott's copy" ? "Scott's copy" : 'View first-edition source');
    caption.target='_blank';
    caption.rel='noopener noreferrer';
    group.append(frame,caption);
    target.append(group);
  }
  return photos;
}

/* Scott's site-wide policy fixes (2026-12-20): nonfiction covers removed
   with their catalog entries; trade paperback covers replaced by the
   first US mass-market edition where one exists. */
{
 const removedNonfiction = {
 "Michael Crichton": [
  "Five Patients",
  "Jasper Johns",
  "Electronic Life",
  "Travels"
 ],
 "Arthur Herzog III": [
  "Smoking and the Public Interest",
  "The War-Peace Establishment",
  "The Church Trap",
  "McCarthy for President",
  "The B.S. Factor",
  "Vesco",
  "How to Write Almost Anything Better",
  "The Woodchipper Murder",
  "17 Days: The Katie Beers Story",
  "A Murder in Our Town"
 ],
 "Stephen King": [
  "Danse Macabre",
  "On Writing",
  "Faithful",
  "Guns"
 ],
 "Ingo Swann": [
  "To Kiss Earth Good-Bye",
  "Cosmic Art",
  "What Will Happen to You When the Soviets Take Over",
  "The Natural ESP",
  "Your Nostradamus Factor",
  "The Great Apparitions of Mary",
  "Penetration: The Question of Extraterrestrial and Human Telepathy",
  "Psychic Sexuality",
  "Secrets of Power, Volume I",
  "Secrets of Power, Volume II",
  "Reality Boxes and Other Black Holes in Human Consciousness",
  "The Wisdom Category",
  "Psychic Literacy: & the Coming Psychic Renaissance",
  "Preserving the Psychic Child",
  "Resurrecting the Mysterious: Ingo Swann's 'Great Lost Work'",
  "Stardust Highways: Ingo Swann's Art of Entertaining",
  "Why Do We Feel There Is More to Us Than We, or Anyone, Knows?"
 ],
 "Hank Searls": [
  "The Lost Prince: Young Joe, the Forgotten Kennedy"
 ],
 "Robert Byrne": [
  "Writing Rackets",
  "McGoorty: The Story of a Billiard Bum",
  "Mrs. Byrne's Dictionary of Unusual, Obscure, and Preposterous Words",
  "Byrne's Standard Book of Pool and Billiards",
  "Byrne's Treasury of Trick Shots in Pool and Billiards",
  "The 637 Best Things Anybody Ever Said",
  "Cat Scan",
  "The Other 637 Best Things Anybody Ever Said",
  "The Third 637 Best Things Anybody Ever Said",
  "Every Day Is Father's Day",
  "The Fourth 637 Best Things Anybody Ever Said",
  "Byrne's Advanced Technique in Pool and Billiards",
  "The Fifth 637 Best Things Anybody Ever Said",
  "Byrne's Wonderful World of Pool and Billiards",
  "Byrne's New Standard Book of Pool and Billiards",
  "Byrne's Complete Book of Pool Shots",
  "Behold My Shorts",
  "The 2,548 Wittiest Things Anybody Ever Said"
 ],
 "Alfred Bester": [
  "The Life and Death of a Satellite"
 ],
 "Dan Simmons": [
  "Going After the Rubber Chicken",
  "Summer Sketches",
  "Negative Spaces: Two Talks"
 ]
};
 for (const [author, titles] of Object.entries(removedNonfiction))
  for (const title of titles) delete bookCovers[author + '::' + title];
 const massMarketCovers = {
 "Michael Crichton::Twister": {"file": "michael-crichton-twister-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1996, "source": "https://www.abebooks.com/9780345408331/plp"},
 "Dan Simmons::Carrion Comfort": {
  "file": "dan-simmons-carrion-comfort-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1990,
  "source": "https://ecx.images-amazon.com/images/P/0446359203.01._SX400_SY800_SCRM_.jpg"
 },
 "Dan Simmons::Hyperion": {
  "file": "dan-simmons-hyperion-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1990,
  "source": "https://burnsiderarebooks.cdn.bibliopolis.com/pictures/140949927.jpg?width=320&height=427&fit=bounds&auto=webp&v=1790265409"
 },
 "Dan Simmons::The Fall of Hyperion": {
  "file": "dan-simmons-the-fall-of-hyperion-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1991,
  "source": "https://pictures.abebooks.com/isbn/9780553288209-us.jpg"
 },
 "Dan Simmons::Prayers to Broken Stones": {
  "file": "dan-simmons-prayers-to-broken-stones-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1992,
  "source": "https://pictures.abebooks.com/isbn/9780553296655-us.jpg"
 },
 "Dan Simmons::Summer of Night": {
  "file": "dan-simmons-summer-of-night-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1992,
  "source": "https://pictures.abebooks.com/isbn/9780446362665-us.jpg"
 },
 "Dan Simmons::Children of the Night": {
  "file": "dan-simmons-children-of-the-night-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1993,
  "source": "https://pictures.abebooks.com/isbn/9780446364751-us.jpg"
 },
 "Dan Simmons::The Hollow Man": {
  "file": "dan-simmons-the-hollow-man-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1993,
  "source": "https://pictures.abebooks.com/inventory/30776841788.jpg"
 },
 "Dan Simmons::Lovedeath": {
  "file": "dan-simmons-lovedeath-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1994,
  "source": "https://b-assets.readersvibe.com/bookcover/67619c8459c21f2ed148a052.jpg"
 },
 "Dan Simmons::Fires of Eden": {
  "file": "dan-simmons-fires-of-eden-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1995,
  "source": "https://ecx.images-amazon.com/images/P/0061056146.01._SX400_SY800_SCRM_.jpg"
 },
 "Dan Simmons::Endymion": {
  "file": "dan-simmons-endymion-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1996,
  "source": "https://ecx.images-amazon.com/images/P/0553572946.01._SX400_SY800_SCRM_.jpg"
 },
 "Dan Simmons::The Rise of Endymion": {
  "file": "dan-simmons-the-rise-of-endymion-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1998,
  "source": "https://nationalbookswap.com/pbs/xl/88/2988/9780553572988.jpg"
 },
 "Dan Simmons::Ilium": {
  "file": "dan-simmons-ilium-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2005,
  "source": "https://ecx.images-amazon.com/images/P/0380817926.01._SX400_SY800_SCRM_.jpg"
 },
 "Dan Simmons::Olympos": {
  "file": "dan-simmons-olympos-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2006,
  "source": "https://ecx.images-amazon.com/images/P/0380817934.01._SX600_SY1200_SCRM_.jpg"
 },
 "Dan Simmons::The Terror": {
  "file": "dan-simmons-the-terror-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2009,
  "source": "https://pictures.abebooks.com/isbn/9780316008075-us.jpg"
 },
 "Dan Simmons::Drood": {
  "file": "dan-simmons-drood-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2011,
  "source": "https://pictures.abebooks.com/isbn/9780316120616-us.jpg"
 },
 "Dan Simmons::Black Hills": {
  "file": "dan-simmons-black-hills-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2011,
  "source": "https://pictures.abebooks.com/isbn/9780316186650-us.jpg"
 },
 "Dan Simmons::Flashback": {
  "file": "dan-simmons-flashback-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2013,
  "source": "https://pictures.abebooks.com/isbn/9780316006972-us.jpg"
 },
 "Stephen King::Joyland": {
  "file": "stephen-king-joyland-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2014,
  "source": "https://img9.artcom-venture.de/814653/cover/big/814653.jpg"
 },
 "Stephen King::Later": {
  "file": "stephen-king-later-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2026,
  "source": "https://pictures.abebooks.com/isbn/9781789098761-us.jpg"
 },
 "Hank Searls::Sounding": {
  "file": "hank-searls-sounding-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1985,
  "source": "https://pictures.abebooks.com/isbn/9780345325266-us.jpg"
 },
 "Alfred Bester::The Deceivers": {
  "file": "alfred-bester-the-deceivers-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1982,
  "source": "https://ourheritage.ac.nz/files/original/e9b399398bac5c66e9e5ae11735ef493.jpg"
 },
 "Alfred Bester::Golem100": {
  "file": "alfred-bester-golem100-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1981,
  "source": "https://www.isfdb.org/wiki/images/3/32/GLMNHNDRD1981.jpg"
 },
 "Frank Herbert::God Emperor of Dune": {
  "file": "frank-herbert-god-emperor-of-dune-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1983,
  "source": "https://pictures.abebooks.com/isbn/9780425062333-us.jpg"
 },
 "Frank Herbert::Heretics of Dune": {
  "file": "frank-herbert-heretics-of-dune-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1986,
  "source": "https://isfdb.org/cgi-bin/title.cgi?1790"
 },
 "Frank Herbert::Direct Descent": {
  "file": "frank-herbert-direct-descent-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1981,
  "source": "https://pictures.abebooks.com/isbn/9780441149032-us.jpg"
 },
 "Frank Herbert::Eye": {
  "file": "frank-herbert-eye-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1987,
  "source": "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1287292657l/1961543.jpg"
 }
};
 for (const [workId, cover] of Object.entries(massMarketCovers)) {
  const photos = bookCovers[workId] || (bookCovers[workId] = []);
  const existing = photos.find(p => p.format === 'paperback');
  if (existing) Object.assign(existing, cover);
  else photos.push(cover);
 }
}

// Robin Cook first-edition covers (traced; gaps: Year of the Intern PB, Mindbend PB,
// Invasion/Abduction no genuine hardcover, Spasm/Bleed paperback unpublished).
Object.assign(bookCovers,{
 "Robin Cook::The Year of the Intern": [
  {
   "file": "robin-cook-the-year-of-the-intern-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1972,
   "source": "https://pictures.abebooks.com/isbn/9780151997404-us.jpg"
  },
  {
   "file": "robin-cook-the-year-of-the-intern-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1973,
   "source": "https://pictures.abebooks.com/inventory/32474276641._SL1500_.jpg"
  }
 ],
 "Robin Cook::Coma": [
  {
   "file": "robin-cook-coma-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1977,
   "source": "https://en.wikipedia.org/wiki/Coma_(novel)"
  },
  {
   "file": "robin-cook-coma-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1977,
   "source": "https://pictures.abebooks.com/isbn/9780451078810-us.jpg"
  }
 ],
 "Robin Cook::Sphinx": [
  {
   "file": "robin-cook-sphinx-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1979,
   "source": "https://pictures.abebooks.com/isbn/9780399123283-us.jpg"
  },
  {
   "file": "robin-cook-sphinx-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1980,
   "source": "https://pictures.abebooks.com/isbn/9780451091949-us.jpg"
  }
 ],
 "Robin Cook::Brain": [
  {
   "file": "robin-cook-brain-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1981,
   "source": "https://pictures.abebooks.com/isbn/9780399125638-us.jpg"
  },
  {
   "file": "robin-cook-brain-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1982,
   "source": "https://pictures.abebooks.com/isbn/9780451112606-us.jpg"
  }
 ],
 "Robin Cook::Fever": [
  {
   "file": "robin-cook-fever-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://en.wikipedia.org/wiki/Fever_(Cook_novel)"
  },
  {
   "file": "robin-cook-fever-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1983,
   "source": "https://pictures.abebooks.com/isbn/9780451119933-us.jpg"
  }
 ],
 "Robin Cook::Godplayer": [
  {
   "file": "robin-cook-godplayer-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1983,
   "source": "https://pictures.abebooks.com/isbn/9780399127649-us.jpg"
  },
  {
   "file": "robin-cook-godplayer-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1984,
   "source": "https://pictures.abebooks.com/isbn/9780451129505-us.jpg"
  }
 ],
 "Robin Cook::Mindbend": [
  {
   "file": "robin-cook-mindbend-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1985,
   "source": "https://pictures.abebooks.com/inventory/1347614095._SL1500_.jpg"
  },
  {
   "file": "robin-cook-mindbend-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://pictures.abebooks.com/inventory/15500762645._SL1500_.jpg"
  }
 ],
 "Robin Cook::Outbreak": [
  {
   "file": "robin-cook-outbreak-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://en.wikipedia.org/wiki/Outbreak_(novel)"
  },
  {
   "file": "robin-cook-outbreak-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1988,
   "source": "https://pictures.abebooks.com/inventory/1000586596._SL1500_.jpg"
  }
 ],
 "Robin Cook::Mortal Fear": [
  {
   "file": "robin-cook-mortal-fear-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1988,
   "source": "https://pictures.abebooks.com/isbn/9780399133183-us.jpg"
  },
  {
   "file": "robin-cook-mortal-fear-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1989,
   "source": "https://pictures.abebooks.com/inventory/31788193220._SL1500_.jpg"
  }
 ],
 "Robin Cook::Mutation": [
  {
   "file": "robin-cook-mutation-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1989,
   "source": "https://pictures.abebooks.com/isbn/9780399134029-us.jpg"
  },
  {
   "file": "robin-cook-mutation-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1990,
   "source": "https://pictures.abebooks.com/inventory/32353339353._SL1500_.jpg"
  }
 ],
 "Robin Cook::Harmful Intent": [
  {
   "file": "robin-cook-harmful-intent-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1990,
   "source": "https://pictures.abebooks.com/inventory/31795101334._SL1500_.jpg"
  },
  {
   "file": "robin-cook-harmful-intent-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1991,
   "source": "Scott's copy"
  }
 ],
 "Robin Cook::Vital Signs": [
  {
   "file": "robin-cook-vital-signs-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1991,
   "source": "https://pictures.abebooks.com/isbn/9780399135750-us.jpg"
  },
  {
   "file": "robin-cook-vital-signs-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1992,
   "source": "https://d3525k1ryd2155.cloudfront.net/h/566/179/1523179566.0.l.jpg"
  }
 ],
 "Robin Cook::Blindsight": [
  {
   "file": "robin-cook-blindsight-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1992,
   "source": "https://pictures.abebooks.com/isbn/9780399136450-us.jpg"
  },
  {
   "file": "robin-cook-blindsight-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1993,
   "source": "https://covers.readinglength.com/aXhRSn2x-L.webp"
  }
 ],
 "Robin Cook::Terminal": [
  {
   "file": "robin-cook-terminal-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1993,
   "source": "https://pictures.abebooks.com/isbn/9780399137716-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-terminal-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1994,
   "source": "https://pictures.abebooks.com/isbn/9780425140949-us._SL500_.jpg"
  }
 ],
 "Robin Cook::Fatal Cure": [
  {
   "file": "robin-cook-fatal-cure-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1994,
   "source": "https://pictures.abebooks.com/isbn/9780399138799-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-fatal-cure-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1995,
   "source": "https://pictures.abebooks.com/isbn/9780425145630-us._SL500_.jpg"
  }
 ],
 "Robin Cook::Acceptable Risk": [
  {
   "file": "robin-cook-acceptable-risk-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1995,
   "source": "https://pictures.abebooks.com/isbn/9780399139710-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-acceptable-risk-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1996,
   "source": "https://images.pangobooks.com/book_images/6iQVlr5KiiQVb8JdYTxAQ8GSLpJ2/1661098712167_6iQVlr5KiiQVb8JdYTxAQ8GSLpJ2?width=800&quality=85&crop=1%3A1"
  }
 ],
 "Robin Cook::Contagion": [
  {
   "file": "robin-cook-contagion-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1996,
   "source": "https://pictures.abebooks.com/isbn/9780399141065-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-contagion-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1996,
   "source": "https://rezised-images.knhbt.cz/1920x1920/61766838.webp"
  }
 ],
 "Robin Cook::Chromosome 6": [
  {
   "file": "robin-cook-chromosome-6-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1997,
   "source": "https://pictures.abebooks.com/isbn/9780399142079-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-chromosome-6-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1998,
   "source": "https://www.picclickimg.com/OYQAAOSwsidkkhBt/Chromosome-6-by-Robin-Cook-Paperback.webp"
  }
 ],
 "Robin Cook::Invasion": [
  {
   "file": "robin-cook-invasion-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1997,
   "source": "https://www.bobshop.co.za/invasion-by-robin-cook/p/688699724"
  }
 ],
 "Robin Cook::Toxin": [
  {
   "file": "robin-cook-toxin-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1998,
   "source": "https://www.betweenthecovers.com/pages/books/157017/robin-cook/toxin"
  },
  {
   "file": "robin-cook-toxin-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1999,
   "source": "https://i.ebayimg.com/images/g/ho4AAOSwTfFbM6xd/s-l1600.jpg"
  }
 ],
 "Robin Cook::Vector": [
  {
   "file": "robin-cook-vector-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1999,
   "source": "https://pictures.abebooks.com/isbn/9780399144714-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-vector-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2000,
   "source": "https://rezised-images.knhbt.cz/1920x1920/41977917.jpg"
  }
 ],
 "Robin Cook::Abduction": [
  {
   "file": "robin-cook-abduction-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2002,
   "source": "https://pictures.abebooks.com/isbn/9780333738849-uk.jpg"
  },
  {
   "file": "robin-cook-abduction-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2000,
   "source": "https://pictures.abebooks.com/inventory/31797737420._SL500_.jpg"
  }
 ],
 "Robin Cook::Shock": [
  {
   "file": "robin-cook-shock-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2001,
   "source": "https://pictures.abebooks.com/isbn/9780399146008-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-shock-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2002,
   "source": "https://pictures.abebooks.com/inventory/31613939999._SL500_.jpg"
  }
 ],
 "Robin Cook::Seizure": [
  {
   "file": "robin-cook-seizure-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2003,
   "source": "https://pictures.abebooks.com/isbn/9780399148767-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-seizure-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2004,
   "source": "https://pictures.abebooks.com/isbn/9780425197943-us._SL500_.jpg"
  }
 ],
 "Robin Cook::Marker": [
  {
   "file": "robin-cook-marker-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2005,
   "source": "https://pictures.abebooks.com/isbn/9780399152931-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-marker-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2006,
   "source": "https://images1.penguinrandomhouse.com/cover/9780425207345"
  }
 ],
 "Robin Cook::Crisis": [
  {
   "file": "robin-cook-crisis-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2006,
   "source": "https://pictures.abebooks.com/isbn/9780399153570-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-crisis-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2007,
   "source": "https://pictures.abebooks.com/isbn/9780425216576-us._SL500_.jpg"
  }
 ],
 "Robin Cook::Critical": [
  {
   "file": "robin-cook-critical-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2007,
   "source": "https://pictures.abebooks.com/isbn/9780399154232-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-critical-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2008,
   "source": "https://pictures.abebooks.com/inventory/32353342983._SL500_.jpg"
  }
 ],
 "Robin Cook::Foreign Body": [
  {
   "file": "robin-cook-foreign-body-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2008,
   "source": "https://pictures.abebooks.com/inventory/32386705059._SL500_.jpg"
  },
  {
   "file": "robin-cook-foreign-body-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2009,
   "source": "https://pictures.abebooks.com/inventory/32353337531._SL500_.jpg"
  }
 ],
 "Robin Cook::Intervention": [
  {
   "file": "robin-cook-intervention-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2009,
   "source": "https://pictures.abebooks.com/isbn/9780399155703-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-intervention-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2010,
   "source": "https://images1.penguinrandomhouse.com/cover/9780425235386"
  }
 ],
 "Robin Cook::Cure": [
  {
   "file": "robin-cook-cure-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2010,
   "source": "https://pictures.abebooks.com/isbn/9780399156625-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-cure-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2011,
   "source": "https://pictures.abebooks.com/inventory/32333299848._SL500_.jpg"
  }
 ],
 "Robin Cook::Death Benefit": [
  {
   "file": "robin-cook-death-benefit-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2011,
   "source": "https://pictures.abebooks.com/isbn/9780399157462-us._SL500_.jpg"
  },
  {
   "file": "robin-cook-death-benefit-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2012,
   "source": "https://pictures.abebooks.com/inventory/31086062430._SL500_.jpg"
  }
 ],
 "Robin Cook::Nano": [
  {
   "file": "robin-cook-nano-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2012,
   "source": "https://images1.penguinrandomhouse.com/cover/9780399160820"
  },
  {
   "file": "robin-cook-nano-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2013,
   "source": "https://images1.penguinrandomhouse.com/cover/9780425261347"
  }
 ],
 "Robin Cook::Cell": [
  {
   "file": "robin-cook-cell-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2014,
   "source": "https://images1.penguinrandomhouse.com/cover/9780399166303"
  },
  {
   "file": "robin-cook-cell-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2014,
   "source": "https://images1.penguinrandomhouse.com/cover/9780425273852"
  }
 ],
 "Robin Cook::Host": [
  {
   "file": "robin-cook-host-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2015,
   "source": "https://images1.penguinrandomhouse.com/cover/9780399172144"
  },
  {
   "file": "robin-cook-host-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2016,
   "source": "https://images1.penguinrandomhouse.com/cover/9780425279687"
  }
 ],
 "Robin Cook::Charlatans": [
  {
   "file": "robin-cook-charlatans-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2017,
   "source": "https://images1.penguinrandomhouse.com/cover/9780735212480"
  },
  {
   "file": "robin-cook-charlatans-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2018,
   "source": "https://images1.penguinrandomhouse.com/cover/9780735212503"
  }
 ],
 "Robin Cook::Pandemic": [
  {
   "file": "robin-cook-pandemic-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2018,
   "source": "https://images1.penguinrandomhouse.com/cover/9780525535331"
  },
  {
   "file": "robin-cook-pandemic-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2019,
   "source": "https://images1.penguinrandomhouse.com/cover/9780525535355"
  }
 ],
 "Robin Cook::Genesis": [
  {
   "file": "robin-cook-genesis-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2019,
   "source": "https://images1.penguinrandomhouse.com/cover/9780525542155"
  },
  {
   "file": "robin-cook-genesis-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2020,
   "source": "https://images1.penguinrandomhouse.com/cover/9780525542179"
  }
 ],
 "Robin Cook::Viral": [
  {
   "file": "robin-cook-viral-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2021,
   "source": "https://images1.penguinrandomhouse.com/cover/9780593328293"
  },
  {
   "file": "robin-cook-viral-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2022,
   "source": "https://images1.penguinrandomhouse.com/cover/9780593328316"
  }
 ],
 "Robin Cook::Night Shift": [
  {
   "file": "robin-cook-night-shift-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2022,
   "source": "https://images1.penguinrandomhouse.com/cover/9780593540183"
  },
  {
   "file": "robin-cook-night-shift-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2023,
   "source": "https://images1.penguinrandomhouse.com/cover/9780593717189"
  }
 ],
 "Robin Cook::Manner of Death": [
  {
   "file": "robin-cook-manner-of-death-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2023,
   "source": "https://images1.penguinrandomhouse.com/cover/9780593713891"
  },
  {
   "file": "robin-cook-manner-of-death-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2024,
   "source": "https://images1.penguinrandomhouse.com/cover/9780593713921"
  }
 ],
 "Robin Cook::Bellevue": [
  {
   "file": "robin-cook-bellevue-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2024,
   "source": "https://images1.penguinrandomhouse.com/cover/9780593718834"
  },
  {
   "file": "robin-cook-bellevue-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2025,
   "source": "https://images1.penguinrandomhouse.com/cover/9780593718841"
  }
 ],
 "Robin Cook::Spasm": [
  {
   "file": "robin-cook-spasm-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2025,
   "source": "https://images1.penguinrandomhouse.com/cover/9798217044931"
  }
 ],
 "Robin Cook::Bleed": [
  {
   "file": "robin-cook-bleed-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2026,
   "source": "https://images1.penguinrandomhouse.com/cover/9798217184125"
  }
 ]
});

// Stephen King cover audit: traced first hardcover + first paperback only.
for(const k of Object.keys(bookCovers))if(k.startsWith("Stephen King::"))delete bookCovers[k];
Object.assign(bookCovers,{
 "Stephen King::Carrie": [
  {
   "file": "stephen-king-carrie-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1974,
   "source": "https://www.stephenkingcollector.com/1st/carrie.html"
  },
  {
   "file": "stephen-king-carrie-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1975,
   "source": "https://www.abebooks.com/first-edition/CARRIE-Signet-E6410-1st-Paperback-1975/32230715528/bd"
  }
 ],
 "Stephen King::'Salem's Lot": [
  {
   "file": "stephen-king-salem-s-lot-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://www.stephenkingcollector.com/1st/salemslot.html"
  },
  {
   "file": "stephen-king-salem-s-lot-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1976,
   "source": "https://www.abebooks.com/first-edition/Salems-Lot-Signet-First-Printing-%241.95/32371959788/bd"
  }
 ],
 "Stephen King::The Shining": [
  {
   "file": "stephen-king-the-shining-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1977,
   "source": "https://www.stephenkingcollector.com/1st/shining.html"
  },
  {
   "file": "stephen-king-the-shining-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1978,
   "source": "https://www.abebooks.com/first-edition/Shining-Rare-Promotional-Bookmark-1st-Printing/32433590695/bd"
  }
 ],
 "Stephen King::Rage": [
  {
   "file": "stephen-king-rage-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1977,
   "source": "https://www.stephenkingcollector.com/1st/rage.html"
  }
 ],
 "Stephen King::The Stand": [
  {
   "file": "stephen-king-the-stand-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1978,
   "source": "https://www.stephenkingcollector.com/1st/stand.html"
  }
 ],
 "Stephen King::Night Shift": [
  {
   "file": "stephen-king-night-shift-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1978,
   "source": "https://www.stephenkingcollector.com/1st/nightshift.html"
  },
  {
   "file": "stephen-king-night-shift-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1979,
   "source": "https://www.abebooks.com/first-edition/Night-Shift-King-Stephen-Signet/32487205922/bd"
  }
 ],
 "Stephen King::The Long Walk": [
  {
   "file": "stephen-king-the-long-walk-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1979,
   "source": "https://www.stephenkingcollector.com/1st/longwalk.html"
  }
 ],
 "Stephen King::The Dead Zone": [
  {
   "file": "stephen-king-the-dead-zone-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1979,
   "source": "https://www.stephenkingcollector.com/1st/deadzone.html"
  },
  {
   "file": "stephen-king-the-dead-zone-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1980,
   "source": "https://www.abebooks.com/first-edition/Dead-Zone-Signet-E9338-August-1980/32230718408/bd"
  }
 ],
 "Stephen King::Firestarter": [
  {
   "file": "stephen-king-firestarter-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1980,
   "source": "https://www.stephenkingcollector.com/1st/firestarter.html"
  },
  {
   "file": "stephen-king-firestarter-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1981,
   "source": "https://www.abebooks.com/book-search/isbn/9780451099648/"
  }
 ],
 "Stephen King::Cujo": [
  {
   "file": "stephen-king-cujo-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1981,
   "source": "https://www.stephenkingcollector.com/1st/cujo.html"
  },
  {
   "file": "stephen-king-cujo-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1982,
   "source": "https://www.abebooks.com/first-edition/CUJO-Signet-AE1729-August-1982-1st/32230719329/bd"
  }
 ],
 "Stephen King::Roadwork": [
  {
   "file": "stephen-king-roadwork-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1981,
   "source": "https://www.stephenkingcollector.com/1st/roadwork.html"
  }
 ],
 "Stephen King::The Running Man": [
  {
   "file": "stephen-king-the-running-man-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1982,
   "source": "https://www.stephenkingcollector.com/1st/runningman.html"
  }
 ],
 "Stephen King::The Dark Tower: The Gunslinger": [
  {
   "file": "stephen-king-the-dark-tower-the-gunslinger-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://www.abebooks.com/book-search/isbn/9780937986509/n/100121502"
  },
  {
   "file": "stephen-king-the-dark-tower-the-gunslinger-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1989,
   "source": "https://www.abebooks.com/first-edition/Dark-Tower-Gunslinger-1st-Printing-$4.95/32116080672/bd"
  }
 ],
 "Stephen King::Different Seasons": [
  {
   "file": "stephen-king-different-seasons-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://www.stephenkingcollector.com/1st/differentseasons.html"
  },
  {
   "file": "stephen-king-different-seasons-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1983,
   "source": "https://www.abebooks.com/first-edition/Different-Seasons-First-Printing-%243.95-Signet/32371955696/bd"
  }
 ],
 "Stephen King::Christine": [
  {
   "file": "stephen-king-christine-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1983,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31310221009"
  },
  {
   "file": "stephen-king-christine-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1983,
   "source": "https://www.abebooks.com/first-edition/CHRISTINE-King-Stephen-Signet-NY/32502801092/bd"
  }
 ],
 "Stephen King::Pet Sematary": [
  {
   "file": "stephen-king-pet-sematary-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1983,
   "source": "https://www.stephenkingcollector.com/1st/petsematary.html"
  },
  {
   "file": "stephen-king-pet-sematary-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1984,
   "source": "https://www.abebooks.com/9780451132376/Pet-Sematary-King-Stephen-9780451137/plp"
  }
 ],
 "Stephen King::Cycle of the Werewolf": [
  {
   "file": "stephen-king-cycle-of-the-werewolf-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1983,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32479896943"
  },
  {
   "file": "stephen-king-cycle-of-the-werewolf-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 1985,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30814132619"
  }
 ],
 "Stephen King::The Talisman": [
  {
   "file": "stephen-king-the-talisman-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1984,
   "source": "https://www.stephenkingcollector.com/1st/talisman.html"
  },
  {
   "file": "stephen-king-the-talisman-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1985,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32576553875"
  }
 ],
 "Stephen King::Thinner": [
  {
   "file": "stephen-king-thinner-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1984,
   "source": "https://www.stephenkingcollector.com/1st/thinner.html"
  },
  {
   "file": "stephen-king-thinner-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1985,
   "source": "https://www.abebooks.com/book-search/title/thinner/author/richard-bachman/first-edition/"
  }
 ],
 "Stephen King::The Eyes of the Dragon": [
  {
   "file": "stephen-king-the-eyes-of-the-dragon-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://www.abebooks.com/first-edition/Eyes-Dragon-Story-First-Edition-Printing/32543341704/bd"
  },
  {
   "file": "stephen-king-the-eyes-of-the-dragon-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1988,
   "source": "https://www.abebooks.com/first-edition/Eyes-Dragon-1st-Printing-$4.50-Signet/32202373914/bd"
  }
 ],
 "Stephen King::Skeleton Crew": [
  {
   "file": "stephen-king-skeleton-crew-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1985,
   "source": "https://www.stephenkingcollector.com/1st/skeletoncrew.html"
  },
  {
   "file": "stephen-king-skeleton-crew-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://www.abebooks.com/book-search/title/skeleton-crew/author/stephen-king/first-edition/"
  }
 ],
 "Stephen King::It": [
  {
   "file": "stephen-king-it-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1986,
   "source": "https://www.stephenkingcollector.com/1st/it.html"
  },
  {
   "file": "stephen-king-it-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1987,
   "source": "https://www.abebooks.com/first-edition/King-Stephen-Signet/32573225162/bd"
  }
 ],
 "Stephen King::The Dark Tower: The Drawing of the Three": [
  {
   "file": "stephen-king-the-dark-tower-the-drawing-of-the-three-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://www.stephenkingcollector.com/limited/dt2.html"
  },
  {
   "file": "stephen-king-the-dark-tower-the-drawing-of-the-three-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1990,
   "source": "https://pictures.abebooks.com/isbn/9780451163523-us.jpg"
  }
 ],
 "Stephen King::Misery": [
  {
   "file": "stephen-king-misery-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://www.stephenkingcollector.com/1st/misery.html"
  },
  {
   "file": "stephen-king-misery-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1988,
   "source": "https://www.abebooks.com/first-edition/Misery-King-Stephen-Signet/31444026993/bd"
  }
 ],
 "Stephen King::The Tommyknockers": [
  {
   "file": "stephen-king-the-tommyknockers-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://www.stephenkingcollector.com/1st/tommyknockers.html"
  },
  {
   "file": "stephen-king-the-tommyknockers-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1988,
   "source": "https://pictures.abebooks.com/isbn/9780451156600-us.jpg"
  }
 ],
 "Stephen King::The Dark Half": [
  {
   "file": "stephen-king-the-dark-half-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1989,
   "source": "https://www.stephenkingcollector.com/1st/darkhalf.html"
  },
  {
   "file": "stephen-king-the-dark-half-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1990,
   "source": "https://www.abebooks.com/first-edition/Dark-Half-King-Stephen-Signet/31523527983/bd"
  }
 ],
 "Stephen King::Four Past Midnight": [
  {
   "file": "stephen-king-four-past-midnight-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1990,
   "source": "https://www.stephenkingcollector.com/1st/fourpastmidnight.html"
  },
  {
   "file": "stephen-king-four-past-midnight-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1991,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?432099"
  }
 ],
 "Stephen King::The Dark Tower: The Waste Lands": [
  {
   "file": "stephen-king-the-dark-tower-the-waste-lands-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1991,
   "source": "https://www.stephenkingcollector.com/limited/dt3.html"
  },
  {
   "file": "stephen-king-the-dark-tower-the-waste-lands-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1993,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?2163"
  }
 ],
 "Stephen King::Needful Things": [
  {
   "file": "stephen-king-needful-things-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1991,
   "source": "https://www.stephenkingcollector.com/1st/needfulthings.html"
  },
  {
   "file": "stephen-king-needful-things-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1992,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?1481"
  }
 ],
 "Stephen King::Gerald's Game": [
  {
   "file": "stephen-king-gerald-s-game-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1992,
   "source": "https://www.stephenkingcollector.com/1st/geraldsgame.html"
  },
  {
   "file": "stephen-king-gerald-s-game-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1993,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?425837"
  }
 ],
 "Stephen King::Dolores Claiborne": [
  {
   "file": "stephen-king-dolores-claiborne-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1993,
   "source": "https://www.stephenkingcollector.com/1st/doloresclaiborne.html"
  },
  {
   "file": "stephen-king-dolores-claiborne-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1993,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?10528"
  }
 ],
 "Stephen King::Nightmares & Dreamscapes": [
  {
   "file": "stephen-king-nightmares-dreamscapes-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1993,
   "source": "https://www.stephenkingcollector.com/1st/nightmares.html"
  },
  {
   "file": "stephen-king-nightmares-dreamscapes-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1994,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?425840+c"
  }
 ],
 "Stephen King::Insomnia": [
  {
   "file": "stephen-king-insomnia-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1994,
   "source": "https://liljas-library.com/img/uscovers/insomnia.jpg"
  },
  {
   "file": "stephen-king-insomnia-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1995,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?18311+c"
  }
 ],
 "Stephen King::Rose Madder": [
  {
   "file": "stephen-king-rose-madder-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1995,
   "source": "https://www.stephenkingcollector.com/1st/rosemadder.html"
  },
  {
   "file": "stephen-king-rose-madder-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1996,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?28512"
  }
 ],
 "Stephen King::The Green Mile": [
  {
   "file": "stephen-king-the-green-mile-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2000,
   "source": "https://pictures.abebooks.com/isbn/9780743210898-us.jpg"
  },
  {
   "file": "stephen-king-the-green-mile-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1996,
   "source": "https://pictures.abebooks.com/isbn/9780451190499-us.jpg"
  }
 ],
 "Stephen King::Desperation": [
  {
   "file": "stephen-king-desperation-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1996,
   "source": "https://www.stephenkingcollector.com/1st/desperation.html"
  },
  {
   "file": "stephen-king-desperation-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1997,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?425885"
  }
 ],
 "Stephen King::The Regulators": [
  {
   "file": "stephen-king-the-regulators-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1996,
   "source": "https://www.stephenkingcollector.com/1st/regulators.html"
  },
  {
   "file": "stephen-king-the-regulators-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1997,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?187971"
  }
 ],
 "Stephen King::The Dark Tower: Wizard and Glass": [
  {
   "file": "stephen-king-the-dark-tower-wizard-and-glass-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1997,
   "source": "https://pictures.abebooks.com/isbn/9781880418383-us.jpg"
  },
  {
   "file": "stephen-king-the-dark-tower-wizard-and-glass-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1998,
   "source": "https://pictures.abebooks.com/isbn/9780451194862-us.jpg"
  }
 ],
 "Stephen King::Bag of Bones": [
  {
   "file": "stephen-king-bag-of-bones-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1998,
   "source": "https://www.stephenkingcollector.com/1st/bagofbones.html"
  },
  {
   "file": "stephen-king-bag-of-bones-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1999,
   "source": "https://pictures.abebooks.com/isbn/9780671024239-us.jpg"
  }
 ],
 "Stephen King::The Girl Who Loved Tom Gordon": [
  {
   "file": "stephen-king-the-girl-who-loved-tom-gordon-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1999,
   "source": "https://www.stephenkingcollector.com/1st/tomgordon.html"
  },
  {
   "file": "stephen-king-the-girl-who-loved-tom-gordon-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2000,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?20335"
  }
 ],
 "Stephen King::Hearts in Atlantis": [
  {
   "file": "stephen-king-hearts-in-atlantis-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1999,
   "source": "https://www.stephenkingcollector.com/1st/heartsinatlantis.html"
  },
  {
   "file": "stephen-king-hearts-in-atlantis-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2000,
   "source": "https://pictures.abebooks.com/isbn/9780671024246-us.jpg"
  }
 ],
 "Stephen King::Dreamcatcher": [
  {
   "file": "stephen-king-dreamcatcher-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2001,
   "source": "https://locusmag.com/index/yr2001/t24.htm"
  },
  {
   "file": "stephen-king-dreamcatcher-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2001,
   "source": "https://www.abebooks.com/9780743436274/Dreamcatcher-King-Stephen-074343627X/plp"
  }
 ],
 "Stephen King::Black House": [
  {
   "file": "stephen-king-black-house-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2001,
   "source": "https://www.publishersweekly.com/9780375504396"
  },
  {
   "file": "stephen-king-black-house-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2002,
   "source": "https://pictures.abebooks.com/isbn/9780345441034-us.jpg"
  }
 ],
 "Stephen King::From a Buick 8": [
  {
   "file": "stephen-king-from-a-buick-8-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2002,
   "source": "https://www.stephenkingcollector.com/1st/buick8.html"
  },
  {
   "file": "stephen-king-from-a-buick-8-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2003,
   "source": "https://rezised-images.knhbt.cz/1920x1920/69152157.jpg"
  }
 ],
 "Stephen King::Everything's Eventual": [
  {
   "file": "stephen-king-everything-s-eventual-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2002,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?40037"
  },
  {
   "file": "stephen-king-everything-s-eventual-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2003,
   "source": "https://i.ebayimg.com/images/g/4jAAAOSwOape8CS8/s-l640.jpg"
  }
 ],
 "Stephen King::The Dark Tower: Wolves of the Calla": [
  {
   "file": "stephen-king-the-dark-tower-wolves-of-the-calla-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2003,
   "source": "https://www.publishersweekly.com/9781880418567"
  },
  {
   "file": "stephen-king-the-dark-tower-wolves-of-the-calla-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2006,
   "source": "https://www.locusmag.com/index/yr2006/b28.htm"
  }
 ],
 "Stephen King::The Dark Tower: Song of Susannah": [
  {
   "file": "stephen-king-the-dark-tower-song-of-susannah-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2004,
   "source": "https://www.publishersweekly.com/9781880418598"
  },
  {
   "file": "stephen-king-the-dark-tower-song-of-susannah-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2006,
   "source": "https://www.locusmag.com/index/yr2006/b28.htm"
  }
 ],
 "Stephen King::The Dark Tower": [
  {
   "file": "stephen-king-the-dark-tower-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2004,
   "source": "https://www.publishersweekly.com/9781880418628"
  },
  {
   "file": "stephen-king-the-dark-tower-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2006,
   "source": "https://www.locusmag.com/index/yr2006/b28.htm"
  }
 ],
 "Stephen King::The Colorado Kid": [
  {
   "file": "stephen-king-the-colorado-kid-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2007,
   "source": "https://veryfinebooks.com/stephen-king-colorado-kid-first-edition-PS-Publishing-2007/"
  },
  {
   "file": "stephen-king-the-colorado-kid-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2005,
   "source": "https://www.stephenkingcollector.com/1st/coloradokid.html"
  }
 ],
 "Stephen King::Cell": [
  {
   "file": "stephen-king-cell-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2006,
   "source": "https://www.stephenkingcollector.com/1st/cell.html"
  },
  {
   "file": "stephen-king-cell-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2006,
   "source": "https://www.locusmag.com/index/yr2006/b28.htm"
  }
 ],
 "Stephen King::Lisey's Story": [
  {
   "file": "stephen-king-lisey-s-story-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2006,
   "source": "https://www.publishersweekly.com/9780743289412"
  },
  {
   "file": "stephen-king-lisey-s-story-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2007,
   "source": "https://www.thriftbooks.com/w/liseys-story_stephen-king/284664/?isbn=1416523359"
  }
 ],
 "Stephen King::Blaze": [
  {
   "file": "stephen-king-blaze-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2007,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?886539"
  },
  {
   "file": "stephen-king-blaze-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2008,
   "source": "https://pictures.abebooks.com/isbn/9781416555049-us.jpg"
  }
 ],
 "Stephen King::Duma Key": [
  {
   "file": "stephen-king-duma-key-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2008,
   "source": "https://www.stephenkingcollector.com/1st/dumakey.html"
  },
  {
   "file": "stephen-king-duma-key-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2008,
   "source": "https://pictures.abebooks.com/isbn/9781416552963-us.jpg"
  }
 ],
 "Stephen King::Just After Sunset": [
  {
   "file": "stephen-king-just-after-sunset-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2008,
   "source": "https://www.stephenkingcollector.com/1st/justaftersunset.html"
  },
  {
   "file": "stephen-king-just-after-sunset-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2009,
   "source": "https://pictures.abebooks.com/isbn/9781416586654-us.jpg"
  }
 ],
 "Stephen King::Under the Dome": [
  {
   "file": "stephen-king-under-the-dome-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2009,
   "source": "https://www.stephenkingcollector.com/1st/underthedome.html"
  },
  {
   "file": "stephen-king-under-the-dome-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2014,
   "source": "https://pictures.abebooks.com/isbn/9781476767277-us.jpg"
  }
 ],
 "Stephen King::Blockade Billy": [
  {
   "file": "stephen-king-blockade-billy-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2010,
   "source": "https://www.stephenkingcollector.com/1st/blockadebilly.html"
  }
 ],
 "Stephen King::Full Dark, No Stars": [
  {
   "file": "stephen-king-full-dark-no-stars-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2010,
   "source": "https://www.publishersweekly.com/9781439192566"
  }
 ],
 "Stephen King::11/22/63": [
  {
   "file": "stephen-king-11-22-63-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2011,
   "source": "https://www.stephenkingcollector.com/1st/112263.html"
  },
  {
   "file": "stephen-king-11-22-63-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2016,
   "source": "https://i.ebayimg.com/images/g/zWsAAeSw0Idp9lVL/s-l500.jpg"
  }
 ],
 "Stephen King::The Dark Tower: The Wind Through the Keyhole": [
  {
   "file": "stephen-king-the-dark-tower-the-wind-through-the-keyhole-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2012,
   "source": "https://pictures.abebooks.com/isbn/9781451658903-us.jpg"
  },
  {
   "file": "stephen-king-the-dark-tower-the-wind-through-the-keyhole-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2013,
   "source": "https://pictures.abebooks.com/isbn/9781451658095-us.jpg"
  }
 ],
 "Stephen King::Joyland": [
  {
   "file": "stephen-king-joyland-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2013,
   "source": "https://veryfinebooks.com/stephen-king-joyland-signed-limited-first-edition-724-DOLSO-Case-Titan-Books/"
  },
  {
   "file": "stephen-king-joyland-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2014,
   "source": "https://pictures.abebooks.com/isbn/9781781167694-us.jpg"
  }
 ],
 "Stephen King::Doctor Sleep": [
  {
   "file": "stephen-king-doctor-sleep-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2013,
   "source": "https://www.stephenkingcollector.com/1st/doctorsleep.html"
  },
  {
   "file": "stephen-king-doctor-sleep-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2016,
   "source": "https://www.vinted.ie/items/9706448057-stephen-king-doctor-sleep-novel-the-shining-sequel-pocket-books-paperback-2016"
  }
 ],
 "Stephen King::The Dark Man": [
  {
   "file": "stephen-king-the-dark-man-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2013,
   "source": "https://bookshopapocalypse.com/products/the-dark-man-by-stephen-king-glenn-chadbourne-first-edition-2013-cemetery-dance"
  }
 ],
 "Stephen King::Mr. Mercedes": [
  {
   "file": "stephen-king-mr-mercedes-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2014,
   "source": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/0d/Mrmercedes.jpg/250px-Mrmercedes.jpg"
  },
  {
   "file": "stephen-king-mr-mercedes-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2015,
   "source": "https://pictures.abebooks.com/isbn/9781501125607-us.jpg"
  }
 ],
 "Stephen King::Revival": [
  {
   "file": "stephen-king-revival-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2014,
   "source": "https://pictures.abebooks.com/isbn/9781476770383-us.jpg"
  },
  {
   "file": "stephen-king-revival-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2017,
   "source": "https://pictures.abebooks.com/isbn/9781501168901-us.jpg"
  }
 ],
 "Stephen King::Finders Keepers": [
  {
   "file": "stephen-king-finders-keepers-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2015,
   "source": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f4/Finders_Keepers_2015.jpg/250px-Finders_Keepers_2015.jpg"
  },
  {
   "file": "stephen-king-finders-keepers-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2016,
   "source": "https://pictures.abebooks.com/isbn/9781501100123-us.jpg"
  }
 ],
 "Stephen King::The Bazaar of Bad Dreams": [
  {
   "file": "stephen-king-the-bazaar-of-bad-dreams-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2015,
   "source": "https://pictures.abebooks.com/isbn/9781501111679-us.jpg"
  },
  {
   "file": "stephen-king-the-bazaar-of-bad-dreams-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2016,
   "source": "https://pictures.abebooks.com/isbn/9781501127878-us.jpg"
  }
 ],
 "Stephen King::End of Watch": [
  {
   "file": "stephen-king-end-of-watch-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2016,
   "source": "https://thumb.wikimedia.org/wikipedia/en/thumb/9/90/End_of_Watch_cover.jpg/250px-End_of_Watch_cover.jpg"
  },
  {
   "file": "stephen-king-end-of-watch-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2017,
   "source": "https://pictures.abebooks.com/isbn/9781501134135-us.jpg"
  }
 ],
 "Stephen King::Sleeping Beauties": [
  {
   "file": "stephen-king-sleeping-beauties-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2017,
   "source": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/ff/Sleeping_Beauties_novel.png/250px-Sleeping_Beauties_novel.png"
  },
  {
   "file": "stephen-king-sleeping-beauties-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2018,
   "source": "https://pictures.abebooks.com/isbn/9781501163418-us.jpg"
  }
 ],
 "Stephen King::Gwendy's Button Box": [
  {
   "file": "stephen-king-gwendy-s-button-box-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2017,
   "source": "https://pictures.abebooks.com/isbn/9781587676109-us.jpg"
  },
  {
   "file": "stephen-king-gwendy-s-button-box-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2017,
   "source": "https://pictures.abebooks.com/isbn/9781501188299-us.jpg"
  }
 ],
 "Stephen King::The Outsider": [
  {
   "file": "stephen-king-the-outsider-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2018,
   "source": "https://thumb.wikimedia.org/wikipedia/en/thumb/e/e4/The_Outsider_by_Stephen_King.jpg/250px-The_Outsider_by_Stephen_King.jpg"
  },
  {
   "file": "stephen-king-the-outsider-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2020,
   "source": "https://pictures.abebooks.com/isbn/9781501180996-us.jpg"
  }
 ],
 "Stephen King::Elevation": [
  {
   "file": "stephen-king-elevation-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2018,
   "source": "https://pictures.abebooks.com/isbn/9781982102319-us.jpg"
  },
  {
   "file": "stephen-king-elevation-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2019,
   "source": "https://pictures.abebooks.com/isbn/9781982102326-us.jpg"
  }
 ],
 "Stephen King::The Institute": [
  {
   "file": "stephen-king-the-institute-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2019,
   "source": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/00/The_Institute_%28King_novel%29.png/250px-The_Institute_%28King_novel%29.png"
  },
  {
   "file": "stephen-king-the-institute-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2021,
   "source": "https://pictures.abebooks.com/isbn/9781982110574-us.jpg"
  }
 ],
 "Stephen King::If It Bleeds": [
  {
   "file": "stephen-king-if-it-bleeds-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2020,
   "source": "https://thumb.wikimedia.org/wikipedia/en/thumb/2/24/If_It_Bleeds_%28Stephen_King%29.png/250px-If_It_Bleeds_%28Stephen_King%29.png"
  },
  {
   "file": "stephen-king-if-it-bleeds-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2022,
   "source": "https://pictures.abebooks.com/isbn/9781982138004-us.jpg"
  }
 ],
 "Stephen King::Later": [
  {
   "file": "stephen-king-later-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2021,
   "source": "https://pictures.abebooks.com/isbn/9781789096552-us.jpg"
  },
  {
   "file": "stephen-king-later-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2021,
   "source": "https://pictures.abebooks.com/isbn/9781789096491-us.jpg"
  }
 ],
 "Stephen King::Billy Summers": [
  {
   "file": "stephen-king-billy-summers-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2021,
   "source": "https://thumb.wikimedia.org/wikipedia/en/thumb/1/1f/First_edition_cover_for_Stephen_King%27s_2021_novel_Billy_Summers.png/250px-First_edition_cover_for_Stephen_King%27s_2021_novel_Billy_Summers.png"
  },
  {
   "file": "stephen-king-billy-summers-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2023,
   "source": "https://pictures.abebooks.com/isbn/9781668010129-us.jpg"
  }
 ],
 "Stephen King::Gwendy's Final Task": [
  {
   "file": "stephen-king-gwendy-s-final-task-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2022,
   "source": "https://pictures.abebooks.com/isbn/9781587678011-us.jpg"
  },
  {
   "file": "stephen-king-gwendy-s-final-task-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2022,
   "source": "https://pictures.abebooks.com/isbn/9781982191559-us.jpg"
  }
 ],
 "Stephen King::Fairy Tale": [
  {
   "file": "stephen-king-fairy-tale-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2022,
   "source": "https://thumb.wikimedia.org/wikipedia/en/thumb/6/68/Fairy_Tale_%28Stephen_King%29.png/250px-Fairy_Tale_%28Stephen_King%29.png"
  },
  {
   "file": "stephen-king-fairy-tale-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2024,
   "source": "https://pictures.abebooks.com/isbn/9781668052679-us.jpg"
  }
 ],
 "Stephen King::Holly": [
  {
   "file": "stephen-king-holly-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2023,
   "source": "https://pictures.abebooks.com/isbn/9781668016138-us.jpg"
  },
  {
   "file": "stephen-king-holly-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2025,
   "source": "https://pictures.abebooks.com/isbn/9781668087824-us.jpg"
  }
 ],
 "Stephen King::You Like It Darker": [
  {
   "file": "stephen-king-you-like-it-darker-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2024,
   "source": "https://pictures.abebooks.com/isbn/9781668037713-us.jpg"
  },
  {
   "file": "stephen-king-you-like-it-darker-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2025,
   "source": "https://pictures.abebooks.com/isbn/9781668037720-us.jpg"
  }
 ],
 "Stephen King::Never Flinch": [
  {
   "file": "stephen-king-never-flinch-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2025,
   "source": "https://thumb.wikimedia.org/wikipedia/en/thumb/c/c1/Never_Flinch_Stephen_King_book_cover.jpg/250px-Never_Flinch_Stephen_King_book_cover.jpg"
  },
  {
   "file": "stephen-king-never-flinch-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2026,
   "source": "https://pictures.abebooks.com/isbn/9781668089347-us.jpg"
  }
 ],
 "Stephen King::Other Worlds Than These": [
  {
   "file": "stephen-king-other-worlds-than-these-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2026,
   "source": "https://pictures.abebooks.com/isbn/9781668233092-us.jpg"
  }
 ]
});

// Thomas N. Scortia first-edition covers (traced; see catalog pass notes).
Object.assign(bookCovers, {
 "Thomas N. Scortia::What Mad Oracle?": [
  {
   "file": "thomas-n-scortia-what-mad-oracle-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1961,
   "source": "https://www.bolerium.com/pages/books/335515/thomas-n-scortia/what-mad-oracle-a-novel-of-the-world-as-it-is"
  }
 ],
 "Thomas N. Scortia::Artery of Fire": [
  {
   "file": "thomas-n-scortia-artery-of-fire-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1972,
   "source": "https://pictures.abebooks.com/inventory/20491123005.jpg"
  },
  {
   "file": "thomas-n-scortia-artery-of-fire-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1973,
   "source": "https://www.isfdb.org/wiki/images/e/e4/ARTRYFFR1974.jpg"
  }
 ],
 "Thomas N. Scortia::Earthwreck!": [
  {
   "file": "thomas-n-scortia-earthwreck-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1974,
   "source": "https://x.sf-encyclopedia.com/gal/Scortia-Earthwreck.jpg"
  }
 ],
 "Thomas N. Scortia::The Glass Inferno": [
  {
   "file": "thomas-n-scortia-the-glass-inferno-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1974,
   "source": "https://pictures.abebooks.com/isbn/9780385051477-us-300.jpg"
  },
  {
   "file": "thomas-n-scortia-the-glass-inferno-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1974,
   "source": "https://pictures.abebooks.com/isbn/9780671787684-us-300.jpg"
  }
 ],
 "Thomas N. Scortia::The Prometheus Crisis": [
  {
   "file": "thomas-n-scortia-the-prometheus-crisis-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://www.bookstellyouwhy.com/pages/books/107018/thomas-n-scortia-frank-m-robinson/the-prometheus-crisis-1st-edition-1st-printing"
  },
  {
   "file": "thomas-n-scortia-the-prometheus-crisis-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1976,
   "source": "https://pictures.abebooks.com/inventory/30819975134.jpg"
  }
 ],
 "Thomas N. Scortia::Caution! Inflammable!": [
  {
   "file": "thomas-n-scortia-caution-inflammable-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://pictures.abebooks.com/isbn/9780385028196-us.jpg"
  },
  {
   "file": "thomas-n-scortia-caution-inflammable-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1976,
   "source": "https://pictures.abebooks.com/inventory/11155647344.jpg"
  }
 ],
 "Thomas N. Scortia::The Nightmare Factor": [
  {
   "file": "thomas-n-scortia-the-nightmare-factor-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1978,
   "source": "https://pictures.abebooks.com/inventory/32537949862.jpg"
  },
  {
   "file": "thomas-n-scortia-the-nightmare-factor-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1979,
   "source": "https://pictures.abebooks.com/isbn/9780553123814-us-300.jpg"
  }
 ],
 "Thomas N. Scortia::The Gold Crew": [
  {
   "file": "thomas-n-scortia-the-gold-crew-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1980,
   "source": "https://www.rarebookcellar.com/pages/books/196571/frank-m-robinson-thomas-n-scortia/the-gold-crew"
  },
  {
   "file": "thomas-n-scortia-the-gold-crew-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1981,
   "source": "https://pictures.abebooks.com/isbn/9780446835220-us-300.jpg"
  }
 ],
 "Thomas N. Scortia::The Best of Thomas N. Scortia": [
  {
   "file": "thomas-n-scortia-the-best-of-thomas-n-scortia-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1981,
   "source": "https://pictures.abebooks.com/isbn/9780385146951-us.jpg"
  }
 ],
 "Thomas N. Scortia::Blow Out!": [
  {
   "file": "thomas-n-scortia-blow-out-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://pictures.abebooks.com/inventory/30582394125.jpg"
  },
  {
   "file": "thomas-n-scortia-blow-out-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1988,
   "source": "https://pictures.abebooks.com/isbn/9780312910402-us-300.jpg"
  }
 ]
});

// Peter Benchley first-edition covers, traced per edition record.
Object.assign(bookCovers, {
 "Peter Benchley::Jaws": [
  {
   "file": "peter-benchley-jaws-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1974,
   "source": "https://pictures.abebooks.com/inventory/32296037760.jpg"
  },
  {
   "file": "peter-benchley-jaws-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1975,
   "source": "https://pictures.abebooks.com/inventory/32309143018.jpg"
  }
 ],
 "Peter Benchley::The Deep": [
  {
   "file": "peter-benchley-the-deep-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://pictures.abebooks.com/inventory/32539512165.jpg"
  },
  {
   "file": "peter-benchley-the-deep-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1977,
   "source": "https://pictures.abebooks.com/inventory/32245526900.jpg"
  }
 ],
 "Peter Benchley::The Island": [
  {
   "file": "peter-benchley-the-island-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1979,
   "source": "https://pictures.abebooks.com/inventory/9906635620.jpg"
  },
  {
   "file": "peter-benchley-the-island-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1980,
   "source": "https://pictures.abebooks.com/inventory/31887039945.jpg"
  }
 ],
 "Peter Benchley::The Girl of the Sea of Cortez": [
  {
   "file": "peter-benchley-the-girl-of-the-sea-of-cortez-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://pictures.abebooks.com/inventory/32243881754.jpg"
  },
  {
   "file": "peter-benchley-the-girl-of-the-sea-of-cortez-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1983,
   "source": "https://pictures.abebooks.com/inventory/31201574936.jpg"
  }
 ],
 "Peter Benchley::Q Clearance": [
  {
   "file": "peter-benchley-q-clearance-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1986,
   "source": "https://pictures.abebooks.com/isbn/9780394553603-us.jpg"
  },
  {
   "file": "peter-benchley-q-clearance-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1987,
   "source": "https://www.abebooks.com/book-search/isbn/9780441694006/"
  }
 ],
 "Peter Benchley::Rummies": [
  {
   "file": "peter-benchley-rummies-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1989,
   "source": "https://www.abebooks.com/book-search/isbn/9780394576671/"
  },
  {
   "file": "peter-benchley-rummies-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1990,
   "source": "https://pictures.abebooks.com/isbn/9780449219454-us.jpg"
  }
 ],
 "Peter Benchley::Beast": [
  {
   "file": "peter-benchley-beast-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1991,
   "source": "https://www.abebooks.com/book-search/isbn/9780679403555/"
  },
  {
   "file": "peter-benchley-beast-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1992,
   "source": "https://www.abebooks.com/book-search/isbn/9780449220894/"
  }
 ],
 "Peter Benchley::White Shark": [
  {
   "file": "peter-benchley-white-shark-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1994,
   "source": "https://pictures.abebooks.com/isbn/9780679403562-us.jpg"
  },
  {
   "file": "peter-benchley-white-shark-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1995,
   "source": "https://www.abebooks.com/book-search/isbn/9780312955731/"
  }
 ]
});

// Greg Bear first-edition covers, traced per edition record.
Object.assign(bookCovers, {
 "Greg Bear::Hegira": [
  {
   "file": "greg-bear-hegira-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1988,
   "source": "https://pictures.abebooks.com/inventory/31764410089._SL500_.jpg"
  },
  {
   "file": "greg-bear-hegira-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1979,
   "source": "https://pictures.abebooks.com/inventory/30304981041._SL500_.jpg"
  }
 ],
 "Greg Bear::Psychlone": [
  {
   "file": "greg-bear-psychlone-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1990,
   "source": "https://d3525k1ryd2155.cloudfront.net/h/971/039/249039971.0.m.1.jpg"
  },
  {
   "file": "greg-bear-psychlone-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1979,
   "source": "https://pictures.abebooks.com/inventory/31839549437._SL500_.jpg"
  }
 ],
 "Greg Bear::Beyond Heaven's River": [
  {
   "file": "greg-bear-beyond-heavens-river-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1989,
   "source": "https://pictures.abebooks.com/inventory/32035320777._SL500_.jpg"
  },
  {
   "file": "greg-bear-beyond-heavens-river-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1980,
   "source": "https://pictures.abebooks.com/inventory/30796113494._SL500_.jpg"
  }
 ],
 "Greg Bear::Strength of Stones": [
  {
   "file": "greg-bear-strength-of-stones-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1991,
   "source": "https://robertgavora.cdn.bibliopolis.com/pictures/48308.jpg?width=800&height=1067&fit=bounds&auto=webp&v=1603144549"
  },
  {
   "file": "greg-bear-strength-of-stones-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1981,
   "source": "https://pictures.abebooks.com/inventory/30902641775._SL500_.jpg"
  }
 ],
 "Greg Bear::The Wind from a Burning Woman": [
  {
   "file": "greg-bear-the-wind-from-a-burning-woman-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1983,
   "source": "https://pictures.abebooks.com/inventory/32562375049._SL500_.jpg"
  },
  {
   "file": "greg-bear-the-wind-from-a-burning-woman-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1984,
   "source": "https://d3525k1ryd2155.cloudfront.net/h/212/604/1386604212.0.l.jpg"
  }
 ],
 "Greg Bear::Corona": [
  {
   "file": "greg-bear-corona-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1985,
   "source": "https://pictures.abebooks.com/inventory/31847173612._SL500_.jpg"
  },
  {
   "file": "greg-bear-corona-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1984,
   "source": "https://pictures.abebooks.com/inventory/22487095375._SL500_.jpg"
  }
 ],
 "Greg Bear::The Infinity Concerto": [
  {
   "file": "greg-bear-the-infinity-concerto-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1988,
   "source": "https://d3525k1ryd2155.cloudfront.net/h/977/038/1602038977.0.l.jpg"
  },
  {
   "file": "greg-bear-the-infinity-concerto-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1984,
   "source": "https://d3525k1ryd2155.cloudfront.net/h/908/899/1451899908.0.m.jpg"
  }
 ],
 "Greg Bear::Blood Music": [
  {
   "file": "greg-bear-blood-music-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1985,
   "source": "https://pictures.abebooks.com/inventory/32413815010._SL500_.jpg"
  },
  {
   "file": "greg-bear-blood-music-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://pictures.abebooks.com/inventory/32482922183._SL500_.jpg"
  }
 ],
 "Greg Bear::Eon": [
  {
   "file": "greg-bear-eon-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1985,
   "source": "https://pictures.abebooks.com/inventory/32396843372._SL500_.jpg"
  },
  {
   "file": "greg-bear-eon-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://d3525k1ryd2155.cloudfront.net/h/410/940/1383940410.0.l.jpg"
  }
 ],
 "Greg Bear::The Serpent Mage": [
  {
   "file": "greg-bear-the-serpent-mage-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1988,
   "source": "https://pictures.abebooks.com/inventory/30744912919._SL500_.jpg"
  },
  {
   "file": "greg-bear-the-serpent-mage-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://pictures.abebooks.com/inventory/22598032205._SL500_.jpg"
  }
 ],
 "Greg Bear::The Forge of God": [
  {
   "file": "greg-bear-the-forge-of-god-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://pictures.abebooks.com/inventory/1389944182._SL1500_.jpg"
  },
  {
   "file": "greg-bear-the-forge-of-god-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1988,
   "source": "https://pictures.abebooks.com/isbn/9780812531671-us.jpg"
  }
 ],
 "Greg Bear::Eternity": [
  {
   "file": "greg-bear-eternity-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1988,
   "source": "https://pictures.abebooks.com/isbn/9780446514026-us._SL300_.jpg"
  },
  {
   "file": "greg-bear-eternity-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1989,
   "source": "https://pictures.abebooks.com/isbn/9780445205475-us.jpg"
  }
 ],
 "Greg Bear::Tangents": [
  {
   "file": "greg-bear-tangents-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1989,
   "source": "https://pictures.abebooks.com/inventory/30773963086._SL300_.jpg"
  },
  {
   "file": "greg-bear-tangents-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1990,
   "source": "https://pictures.abebooks.com/inventory/7382520033._SL300_.jpg"
  }
 ],
 "Greg Bear::Queen of Angels": [
 {
  "file": "greg-bear-queen-of-angels-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 1990,
  "source": "https://pictures.abebooks.com/isbn/9780446514002-us.jpg"
 },
 {
  "file": "greg-bear-queen-of-angels-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1991,
  "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780446361309"
 }
],
 "Greg Bear::Heads": [
  {
   "file": "greg-bear-heads-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1990,
   "source": "https://pictures.abebooks.com/isbn/9780712636780-us.jpg"
  },
  {
   "file": "greg-bear-heads-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1992,
   "source": "https://pictures.abebooks.com/isbn/9780812519969-us._SL300_.jpg"
  }
 ],
 "Greg Bear::Anvil of Stars": [
  {
   "file": "greg-bear-anvil-of-stars-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1992,
   "source": "https://pictures.abebooks.com/isbn/9780712638852-us.jpg"
  },
  {
   "file": "greg-bear-anvil-of-stars-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1993,
   "source": "https://pictures.abebooks.com/isbn/9780446364034-us.jpg"
  }
 ],
 "Greg Bear::Moving Mars": [
  {
   "file": "greg-bear-moving-mars-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1993,
   "source": "https://pictures.abebooks.com/inventory/32505182501._SL300_.jpg"
  },
  {
   "file": "greg-bear-moving-mars-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1994,
   "source": "https://pictures.abebooks.com/isbn/9780812524802-us.jpg"
  }
 ],
 "Greg Bear::Legacy": [
  {
   "file": "greg-bear-legacy-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1995,
   "source": "https://pictures.abebooks.com/isbn/9780312855161-us.jpg"
  },
  {
   "file": "greg-bear-legacy-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1996,
   "source": "https://pictures.abebooks.com/isbn/9780812524819-us.jpg"
  }
 ],
 "Greg Bear::Slant": [
  {
   "file": "greg-bear-slant-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1997,
   "source": "https://pictures.abebooks.com/inventory/22880389513._SL300_.jpg"
  },
  {
   "file": "greg-bear-slant-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1998,
   "source": "https://pictures.abebooks.com/isbn/9780812524826-us.jpg"
  }
 ],
 "Greg Bear::Foundation and Chaos": [
  {
   "file": "greg-bear-foundation-and-chaos-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1998,
   "source": "https://pictures.abebooks.com/isbn/9780061052422-us.jpg"
  },
  {
   "file": "greg-bear-foundation-and-chaos-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1999,
   "source": "https://pictures.abebooks.com/isbn/9780061056406-us.jpg"
  }
 ],
 "Greg Bear::Dinosaur Summer": [
  {
   "file": "greg-bear-dinosaur-summer-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1998,
   "source": "https://www.abebooks.com/book-search/isbn/9780446520980/"
  },
  {
   "file": "greg-bear-dinosaur-summer-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1999,
   "source": "https://www.abebooks.com/book-search/isbn/9780446606660/"
  }
 ],
 "Greg Bear::Darwin's Radio": [
  {
   "file": "greg-bear-darwins-radio-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1999,
   "source": "https://www.abebooks.com/book-search/isbn/9780002257312/"
  },
  {
   "file": "greg-bear-darwins-radio-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2000,
   "source": "https://books.google.com/books/content?id=pUvpqHx_AdIC&printsec=frontcover&img=1&zoom=0"
  }
 ],
 "Greg Bear::Rogue Planet": [
  {
   "file": "greg-bear-rogue-planet-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2000,
   "source": "https://www.abebooks.com/book-search/isbn/9780345435385/"
  },
  {
   "file": "greg-bear-rogue-planet-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2001,
   "source": "https://isfdb.stoecker.eu/images/5/5f/RGPLNTSTRW2001.jpg"
  }
 ],
 "Greg Bear::Vitals": [
  {
   "file": "greg-bear-vitals-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2002,
   "source": "https://www.abebooks.com/book-search/isbn/9780345435286/"
  },
  {
   "file": "greg-bear-vitals-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2003,
   "source": "https://www.gregbear.com/covers/large/vitals_alt5.jpg"
  }
 ],
 "Greg Bear::The Collected Stories of Greg Bear": [
  {
   "file": "greg-bear-the-collected-stories-of-greg-bear-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2002,
   "source": "https://www.abebooks.com/book-search/isbn/9780765301604/"
  },
  {
   "file": "greg-bear-the-collected-stories-of-greg-bear-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2003,
   "source": "https://www.abebooks.com/book-search/isbn/9780765301611/"
  }
 ],
 "Greg Bear::Darwin's Children": [
  {
   "file": "greg-bear-darwins-children-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2003,
   "source": "https://www.gregbear.com/covers/large/darwinschildren.jpg"
  },
  {
   "file": "greg-bear-darwins-children-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2004,
   "source": "https://isfdb.stoecker.eu/images/e/e6/DRWNSCHLD2004.jpg"
  }
 ],
 "Greg Bear::Dead Lines": [
  {
   "file": "greg-bear-dead-lines-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2004,
   "source": "https://pictures.abebooks.com/inventory/30818168022._SL500_.jpg"
  },
  {
   "file": "greg-bear-dead-lines-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2005,
   "source": "https://www.abebooks.com/book-search/isbn/9780345448385/"
  }
 ],
 "Greg Bear::Quantico": [
  {
   "file": "greg-bear-quantico-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2005,
   "source": "https://www.abebooks.com/book-search/isbn/9780007129782/"
  },
  {
   "file": "greg-bear-quantico-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2008,
   "source": "https://pictures.abebooks.com/isbn/9781593154738-us.jpg"
  }
 ],
 "Greg Bear::City at the End of Time": [
  {
   "file": "greg-bear-city-at-the-end-of-time-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2008,
   "source": "https://www.abebooks.com/book-search/isbn/9780575081888/"
  },
  {
   "file": "greg-bear-city-at-the-end-of-time-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2008,
   "source": "https://www.abebooks.com/book-search/isbn/9780575081895/"
  }
 ],
 "Greg Bear::Mariposa": [
  {
   "file": "greg-bear-mariposa-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2009,
   "source": "https://pictures.abebooks.com/isbn/9781593154974-us.jpg"
  },
  {
   "file": "greg-bear-mariposa-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2010,
   "source": "https://pictures.abebooks.com/isbn/9781593155926-us.jpg"
  }
 ],
 "Greg Bear::Hull Zero Three": [
  {
   "file": "greg-bear-hull-zero-three-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2010,
   "source": "https://pictures.abebooks.com/isbn/9780316072816-us.jpg"
  },
  {
   "file": "greg-bear-hull-zero-three-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2011,
   "source": "https://pictures.abebooks.com/isbn/9780316072809-us.jpg"
  }
 ],
 "Greg Bear::Halo: Cryptum": [
  {
   "file": "greg-bear-halo-cryptum-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2011,
   "source": "https://pictures.abebooks.com/isbn/9780765323965-us.jpg"
  },
  {
   "file": "greg-bear-halo-cryptum-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2011,
   "source": "https://pictures.abebooks.com/isbn/9780765330048-us.jpg"
  }
 ],
 "Greg Bear::Halo: Primordium": [
 {
  "file": "greg-bear-halo-primordium-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2012,
  "source": "https://pictures.abebooks.com/isbn/9780765323972-us.jpg"
 },
 {
  "file": "greg-bear-halo-primordium-paperback.jpg",
  "format": "paperback",
  "label": "Trade",
  "year": 2012,
  "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780765333070"
 }
],
 "Greg Bear::The Mongoliad: Book One": [
  {
   "file": "greg-bear-the-mongoliad-book-one-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2012,
   "source": "https://pictures.abebooks.com/isbn/9781612184692-us.jpg"
  },
  {
   "file": "greg-bear-the-mongoliad-book-one-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2012,
   "source": "https://pictures.abebooks.com/isbn/9781612182360-us.jpg"
  }
 ],
 "Greg Bear::Halo: Silentium": [
  {
   "file": "greg-bear-halo-silentium-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2013,
   "source": "https://pictures.abebooks.com/isbn/9780765323989-us.jpg"
  },
  {
   "file": "greg-bear-halo-silentium-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2014,
   "source": "https://pictures.abebooks.com/isbn/9780765337344-us.jpg"
  }
 ],
 "Greg Bear::War Dogs": [
  {
   "file": "greg-bear-war-dogs-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2014,
   "source": "https://pictures.abebooks.com/isbn/9780316072830-us.jpg"
  },
  {
   "file": "greg-bear-war-dogs-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2015,
   "source": "https://pictures.abebooks.com/isbn/9780316072823-us.jpg"
  }
 ],
 "Greg Bear::Killing Titan": [
  {
   "file": "greg-bear-killing-titan-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2015,
   "source": "https://pictures.abebooks.com/isbn/9780316224000-us.jpg"
  },
  {
   "file": "greg-bear-killing-titan-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2016,
   "source": "https://pictures.abebooks.com/isbn/9780316223980-us.jpg"
  }
 ],
 "Greg Bear::Take Back the Sky": [
  {
   "file": "greg-bear-take-back-the-sky-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2016,
   "source": "https://pictures.abebooks.com/isbn/9780316223973-us.jpg"
  },
  {
   "file": "greg-bear-take-back-the-sky-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2017,
   "source": "https://pictures.abebooks.com/isbn/9780316223959-us.jpg"
  }
 ],
 "Greg Bear::The Unfinished Land": [
  {
   "file": "greg-bear-the-unfinished-land-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2021,
   "source": "https://pictures.abebooks.com/isbn/9781328589903-us.jpg"
  },
  {
   "file": "greg-bear-the-unfinished-land-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2022,
   "source": "https://pictures.abebooks.com/isbn/9780358645504-us.jpg"
  }
 ]
});

// Arthur C. Clarke first-edition covers, traced per edition record.
Object.assign(bookCovers, {
 "Arthur C. Clarke::Prelude to Space": [
  {
   "file": "arthur-c-clarke-prelude-to-space-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1951,
   "source": "https://pictures.abebooks.com/inventory/32311772108._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-prelude-to-space-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1954,
   "source": "https://pictures.abebooks.com/inventory/31538106194._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::The Sands of Mars": [
  {
   "file": "arthur-c-clarke-the-sands-of-mars-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1952,
   "source": "https://pictures.abebooks.com/inventory/32535300857._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-the-sands-of-mars-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1954,
   "source": "https://pictures.abebooks.com/inventory/22598032624._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::Islands in the Sky": [
  {
   "file": "arthur-c-clarke-islands-in-the-sky-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1952,
   "source": "https://pictures.abebooks.com/inventory/31329170825._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-islands-in-the-sky-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1960,
   "source": "https://pictures.abebooks.com/inventory/30765275912._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::Against the Fall of Night": [
  {
   "file": "arthur-c-clarke-against-the-fall-of-night-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1953,
   "source": "https://pictures.abebooks.com/inventory/32541456531._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-against-the-fall-of-night-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1954,
   "source": "https://pictures.abebooks.com/inventory/32307389980._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::Childhood's End": [
  {
   "file": "arthur-c-clarke-childhood-s-end-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1953,
   "source": "https://pictures.abebooks.com/inventory/19009334240._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-childhood-s-end-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1953,
   "source": "https://pictures.abebooks.com/inventory/32534260145._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::Expedition to Earth": [
  {
   "file": "arthur-c-clarke-expedition-to-earth-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1953,
   "source": "https://pictures.abebooks.com/inventory/31329170804._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-expedition-to-earth-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1953,
   "source": "https://pictures.abebooks.com/inventory/32111857970._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::Earthlight": [
  {
   "file": "arthur-c-clarke-earthlight-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1955,
   "source": "https://pictures.abebooks.com/inventory/31363106054._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-earthlight-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1955,
   "source": "https://pictures.abebooks.com/inventory/32518771186._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::Reach for Tomorrow": [
 {
  "file": "arthur-c-clarke-reach-for-tomorrow-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1956,
  "source": "https://pictures.abebooks.com/inventory/32571997014._SL300_.jpg"
 },
 {
  "file": "arthur-c-clarke-reach-for-tomorrow-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 1956,
  "source": "https://www.abebooks.com/servlet/SearchResults?an=Arthur+C.+Clarke&tn=Reach+for+Tomorrow&kn=Ballantine+hardcover+1956"
 }
],
 "Arthur C. Clarke::The City and the Stars": [
  {
   "file": "arthur-c-clarke-the-city-and-the-stars-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1956,
   "source": "https://pictures.abebooks.com/inventory/31203988249._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-the-city-and-the-stars-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://pictures.abebooks.com/inventory/31886952053._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::Tales from the White Hart": [
  {
   "file": "arthur-c-clarke-tales-from-the-white-hart-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://pictures.abebooks.com/inventory/31883996941._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-tales-from-the-white-hart-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1970,
   "source": "https://pictures.abebooks.com/inventory/8720900347._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::The Deep Range": [
  {
   "file": "arthur-c-clarke-the-deep-range-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1957,
   "source": "https://pictures.abebooks.com/inventory/30380986553._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-the-deep-range-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1958,
   "source": "https://d3525k1ryd2155.cloudfront.net/h/913/112/1398112913.0.l.jpg"
  }
 ],
 "Arthur C. Clarke::The Other Side of the Sky": [
  {
   "file": "arthur-c-clarke-the-other-side-of-the-sky-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1958,
   "source": "https://pictures.abebooks.com/inventory/32226818365._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-the-other-side-of-the-sky-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1959,
   "source": "https://pictures.abebooks.com/inventory/31020710307._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::A Fall of Moondust": [
  {
   "file": "arthur-c-clarke-a-fall-of-moondust-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1961,
   "source": "https://pictures.abebooks.com/inventory/31329175582._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-a-fall-of-moondust-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1963,
   "source": "https://pictures.abebooks.com/inventory/2583126611._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::Tales of Ten Worlds": [
  {
   "file": "arthur-c-clarke-tales-of-ten-worlds-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1962,
   "source": "https://lornebair.cdn.bibliopolis.com/pictures/52317.jpg"
  },
  {
   "file": "arthur-c-clarke-tales-of-ten-worlds-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1964,
   "source": "https://pictures.abebooks.com/inventory/30529764550._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::Dolphin Island": [
  {
   "file": "arthur-c-clarke-dolphin-island-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1963,
   "source": "https://pictures.abebooks.com/inventory/31052821079._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-dolphin-island-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1968,
   "source": "https://pictures.abebooks.com/inventory/31796657309._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::Glide Path": [
  {
   "file": "arthur-c-clarke-glide-path-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1965,
   "source": "https://pictures.abebooks.com/inventory/32309133312._SL300_.jpg"
  }
 ],
 "Arthur C. Clarke::The Nine Billion Names of God": [
  {
   "file": "arthur-c-clarke-the-nine-billion-names-of-god-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1967,
   "source": "https://lwcurrey.cdn.bibliopolis.com/pictures/140796.jpg?width=320&height=427&fit=bounds&auto=webp&v=1682008037"
  }
 ],
 "Arthur C. Clarke::2001: A Space Odyssey": [
  {
   "file": "arthur-c-clarke-2001-a-space-odyssey-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1968,
   "source": "https://www.picclickimg.com/itsAAeSwl1dqnLz8/2001-A-Space-Odyssey-Arthur-Clarke-1968-HC.webp"
  },
  {
   "file": "arthur-c-clarke-2001-a-space-odyssey-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1968,
   "source": "https://u-mercari-images.mercdn.net/photos/m65871039562_1.jpg?width=2560&quality=75&_=1715734604"
  }
 ],
 "Arthur C. Clarke::The Wind from the Sun": [
  {
   "file": "arthur-c-clarke-the-wind-from-the-sun-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1972,
   "source": "https://m.media-amazon.com/images/I/71UMuhrAVhL.SS700.jpg"
  },
  {
   "file": "arthur-c-clarke-the-wind-from-the-sun-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1973,
   "source": "https://vintagebookseller.myshopify.com/cdn/shop/products/Book721_fae986ab-3e0a-4d5a-b768-9049cf216f48_large.jpg?v=1678554026"
  }
 ],
 "Arthur C. Clarke::Rendezvous with Rama": [
  {
   "file": "arthur-c-clarke-rendezvous-with-rama-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1973,
   "source": "https://pictures.abebooks.com/inventory/32529663637._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-rendezvous-with-rama-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1974,
   "source": "https://postmarkedfromthestars.com/cdn/shop/products/image_553eed99-a80b-4e31-8c94-c50da3f18886_600x.jpg?v=1640715895"
  }
 ],
 "Arthur C. Clarke::The Best of Arthur C. Clarke": [
 {
  "file": "arthur-c-clarke-the-best-of-arthur-c-clarke-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1973,
  "source": "https://i.ebayimg.com/thumbs/images/g/Gp4AAOSw5CllVMpa/s-l400.jpg"
 },
 {
  "file": "arthur-c-clarke-the-best-of-arthur-c-clarke-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 1973,
  "source": "https://www.abebooks.com/servlet/SearchResults?an=Arthur+C.+Clarke&tn=The+Best+of+Arthur+C+Clarke&kn=Sidgwick"
 }
],
 "Arthur C. Clarke::Imperial Earth": [
  {
   "file": "arthur-c-clarke-imperial-earth-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://pictures.abebooks.com/inventory/30547762017._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-imperial-earth-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1976,
   "source": "https://honeyburnbooks.com/cdn/shop/files/IMG-5120_8c045c05-ee81-4710-a1d3-9ee32f40d8b0.jpg?v=1750032350"
  }
 ],
 "Arthur C. Clarke::The Fountains of Paradise": [
 {
  "file": "arthur-c-clarke-the-fountains-of-paradise-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 1979,
  "source": "https://pictures.abebooks.com/inventory/31384913036._SL300_.jpg"
 },
 {
  "file": "arthur-c-clarke-the-fountains-of-paradise-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1980,
  "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345253569"
 }
],
 "Arthur C. Clarke::2010: Odyssey Two": [
  {
   "file": "arthur-c-clarke-2010-odyssey-two-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://images.pangobooks.com/images/f8639bc6-6de5-47e8-98e9-f0da88f6db2b"
  },
  {
   "file": "arthur-c-clarke-2010-odyssey-two-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1984,
   "source": "https://www.picclickimg.com/CsYAAOSw2Itk5SWV/2010-Odyssey-Two-by-Arthur-C-Clarke-1984.webp"
  }
 ],
 "Arthur C. Clarke::The Sentinel": [

  {
   "file": "arthur-c-clarke-the-sentinel-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://postmarkedfromthestars.com/cdn/shop/files/EAA3E48E-26D7-4273-9746-5C95720405DE_360x.jpg?v=1715142778"
  }
 ],
 "Arthur C. Clarke::The Songs of Distant Earth": [
  {
   "file": "arthur-c-clarke-the-songs-of-distant-earth-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1986,
   "source": "https://www.picclickimg.com/TtQAAOSw7VhavSat/1986-The-Songs-Of-Distant-Earth-by-Arthur.webp"
  },
  {
   "file": "arthur-c-clarke-the-songs-of-distant-earth-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1987,
   "source": "https://madisonpaperbacks.com/cdn/shop/files/f68065ef-5848-4d2c-ba2d-9d486e48788f.jpg?v=1793914020&width=1445"
  }
 ],
 "Arthur C. Clarke::2061: Odyssey Three": [
  {
   "file": "arthur-c-clarke-2061-odyssey-three-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1988,
   "source": "https://www.picclickimg.com/J-gAAOSwQTVmKZvx/2061-odyssey-three-by-ARTHUR-C-CLARKE-Del.webp"
  },
  {
   "file": "arthur-c-clarke-2061-odyssey-three-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1989,
   "source": "https://www.picclickimg.com/YN8AAOSwhXNl76R8/2061-ODYSSEY-THREE-Space-Odyssey-Series-by-Arthur.webp"
  }
 ],
 "Arthur C. Clarke::Cradle": [
  {
   "file": "arthur-c-clarke-cradle-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1988,
   "source": "https://pictures.abebooks.com/isbn/9780575041646-us-300.jpg"
  },
  {
   "file": "arthur-c-clarke-cradle-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1989,
   "source": "https://pictures.abebooks.com/isbn/9780446356015-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::Rama II": [
  {
   "file": "arthur-c-clarke-rama-ii-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1989,
   "source": "https://pictures.abebooks.com/isbn/9780575045453-us-300.jpg"
  },
  {
   "file": "arthur-c-clarke-rama-ii-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1990,
   "source": "https://pictures.abebooks.com/isbn/9780553286588-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::Tales from Planet Earth": [
  {
   "file": "arthur-c-clarke-tales-from-planet-earth-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 1990,
   "source": "https://pictures.abebooks.com/isbn/9780553348835-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::Beyond the Fall of Night": [
  {
   "file": "arthur-c-clarke-beyond-the-fall-of-night-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1990,
   "source": "https://pictures.abebooks.com/isbn/9780399134999-us-300.jpg"
  },
  {
   "file": "arthur-c-clarke-beyond-the-fall-of-night-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1991,
   "source": "https://pictures.abebooks.com/isbn/9780441056125-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::The Ghost from the Grand Banks": [
  {
   "file": "arthur-c-clarke-the-ghost-from-the-grand-banks-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1990,
   "source": "https://pictures.abebooks.com/isbn/9780575049062-us-300.jpg"
  },
  {
   "file": "arthur-c-clarke-the-ghost-from-the-grand-banks-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1992,
   "source": "https://pictures.abebooks.com/isbn/9780553293876-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::More Than One Universe": [
  {
   "file": "arthur-c-clarke-more-than-one-universe-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1991,
   "source": "https://pictures.abebooks.com/isbn/9780553291896-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::The Garden of Rama": [
  {
   "file": "arthur-c-clarke-the-garden-of-rama-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1991,
   "source": "https://images.pangobooks.com/images/e11b4545-4f59-42b0-bb9c-b05c70a831ca"
  },
  {
   "file": "arthur-c-clarke-the-garden-of-rama-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1992,
   "source": "https://pictures.abebooks.com/isbn/9780553298178-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::Rama Revealed": [
  {
   "file": "arthur-c-clarke-rama-revealed-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1994,
   "source": "https://pictures.abebooks.com/isbn/9780553095364-us.jpg"
  },
  {
   "file": "arthur-c-clarke-rama-revealed-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1995,
   "source": "https://pictures.abebooks.com/isbn/9780553569476-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::The Hammer of God": [
  {
   "file": "arthur-c-clarke-the-hammer-of-god-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1993,
   "source": "https://pictures.abebooks.com/isbn/9780553095579-us._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-the-hammer-of-god-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1994,
   "source": "https://pictures.abebooks.com/isbn/9780553568714-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::Richter 10": [
  {
   "file": "arthur-c-clarke-richter-10-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1996,
   "source": "https://pictures.abebooks.com/isbn/9780553097085-us._SL300_.jpg"
  },
  {
   "file": "arthur-c-clarke-richter-10-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1997,
   "source": "https://pictures.abebooks.com/isbn/9780553573336-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::3001: The Final Odyssey": [
  {
   "file": "arthur-c-clarke-3001-the-final-odyssey-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1997,
   "source": "https://pictures.abebooks.com/isbn/9780345315229-us-300.jpg"
  },
  {
   "file": "arthur-c-clarke-3001-the-final-odyssey-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1998,
   "source": "https://pictures.abebooks.com/isbn/9780345423498-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::The Trigger": [
  {
   "file": "arthur-c-clarke-the-trigger-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1999,
   "source": "https://pictures.abebooks.com/isbn/9780553104585-us.jpg"
  },
  {
   "file": "arthur-c-clarke-the-trigger-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2000,
   "source": "https://pictures.abebooks.com/isbn/9780553576207-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::The Collected Stories of Arthur C. Clarke": [
  {
   "file": "arthur-c-clarke-the-collected-stories-of-arthur-c-clarke-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2001,
   "source": "https://pictures.abebooks.com/isbn/9780312878214-us-300.jpg"
  },
  {
   "file": "arthur-c-clarke-the-collected-stories-of-arthur-c-clarke-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2002,
   "source": "https://pictures.abebooks.com/isbn/9780312878603-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::The Light of Other Days": [
  {
   "file": "arthur-c-clarke-the-light-of-other-days-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2000,
   "source": "https://pictures.abebooks.com/isbn/9780312871994-us-300.jpg"
  },
  {
   "file": "arthur-c-clarke-the-light-of-other-days-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2001,
   "source": "https://pictures.abebooks.com/isbn/9780812576405-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::Time's Eye": [
  {
   "file": "arthur-c-clarke-time-s-eye-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2004,
   "source": "https://upload.wikimedia.org/wikipedia/en/3/37/Time%27s_Eye_-_baxter2.JPG"
  },
  {
   "file": "arthur-c-clarke-time-s-eye-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2005,
   "source": "https://pictures.abebooks.com/isbn/9780345452474-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::Sunstorm": [
  {
   "file": "arthur-c-clarke-sunstorm-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2005,
   "source": "https://pictures.abebooks.com/isbn/9780345452504-us-300.jpg"
  },
  {
   "file": "arthur-c-clarke-sunstorm-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2006,
   "source": "https://pictures.abebooks.com/isbn/9780345452511-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::Firstborn": [
  {
   "file": "arthur-c-clarke-firstborn-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2007,
   "source": "https://pictures.abebooks.com/isbn/9780345491572-us-300.jpg"
  },
  {
   "file": "arthur-c-clarke-firstborn-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2008,
   "source": "https://pictures.abebooks.com/isbn/9780345491589-us-300.jpg"
  }
 ],
 "Arthur C. Clarke::The Last Theorem": [
 {
  "file": "arthur-c-clarke-the-last-theorem-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2008,
  "source": "https://pictures.abebooks.com/isbn/9780345470218-us-300.jpg"
 },
 {
  "file": "arthur-c-clarke-the-last-theorem-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2009,
  "source": "https://www.abebooks.com/servlet/SearchResults?an=Arthur+C.+Clarke&tn=The+Last+Theorem&kn=Del+Rey+paperback"
 }
],
 "Lincoln Child::Utopia": [
 {
  "file": "lincoln-child-utopia-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2002,
  "source": "https://images-na.ssl-images-amazon.com/images/P/0385506686.01.L.jpg"
 },
 {
  "file": "lincoln-child-utopia-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2003,
  "source": "https://images1.penguinrandomhouse.com/cover/9780345455208"
 }
],
 "Lincoln Child::Death Match": [
 {
  "file": "lincoln-child-death-match-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2004,
  "source": "https://images-na.ssl-images-amazon.com/images/P/0385506708.01.L.jpg"
 },
 {
  "file": "lincoln-child-death-match-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2006,
  "source": "https://images1.penguinrandomhouse.com/cover/9780307275561"
 }
],
 "Lincoln Child::Deep Storm": [
 {
  "file": "lincoln-child-deep-storm-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2007,
  "source": "https://images-na.ssl-images-amazon.com/images/P/0385515502.01.L.jpg"
 },
 {
  "file": "lincoln-child-deep-storm-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2008,
  "source": "https://images1.penguinrandomhouse.com/cover/9781400095476"
 }
],
 "Lincoln Child::Terminal Freeze": [
 {
  "file": "lincoln-child-terminal-freeze-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2009,
  "source": "https://images-na.ssl-images-amazon.com/images/P/0385515510.01.L.jpg"
 },
 {
  "file": "lincoln-child-terminal-freeze-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2009,
  "source": "https://images1.penguinrandomhouse.com/cover/9781400095483"
 }
],
 "Lincoln Child::The Third Gate": [
 {
  "file": "lincoln-child-the-third-gate-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2012,
  "source": "https://images1.penguinrandomhouse.com/cover/9780385531382"
 },
 {
  "file": "lincoln-child-the-third-gate-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2013,
  "source": "https://images1.penguinrandomhouse.com/cover/9780307473745"
 }
],
 "Lincoln Child::The Forgotten Room": [
 {
  "file": "lincoln-child-the-forgotten-room-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2015,
  "source": "https://images1.penguinrandomhouse.com/cover/9780385531405"
 },
 {
  "file": "lincoln-child-the-forgotten-room-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2016,
  "source": "https://images1.penguinrandomhouse.com/cover/9780307473752"
 }
],
 "Lincoln Child::Full Wolf Moon": [
 {
  "file": "lincoln-child-full-wolf-moon-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2017,
  "source": "https://images1.penguinrandomhouse.com/cover/9780385531429"
 },
 {
  "file": "lincoln-child-full-wolf-moon-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2018,
  "source": "https://images1.penguinrandomhouse.com/cover/9780307473769"
 }
],
 "Lincoln Child::Chrysalis": [
 {
  "file": "lincoln-child-chrysalis-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2022,
  "source": "https://images1.penguinrandomhouse.com/cover/9780385543675"
 },
 {
  "file": "lincoln-child-chrysalis-paperback.jpg",
  "format": "paperback",
  "label": "Trade",
  "year": 2023,
  "source": "https://images1.penguinrandomhouse.com/cover/9780525562481"
 }
]
});


// Clive Cussler first-edition covers.
Object.assign(bookCovers, {"Clive Cussler::The Mediterranean Caper": [{"file": "clive-cussler-the-mediterranean-caper-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1973, "source": "https://pictures.abebooks.com/isbn/9780515031799-us.jpg"}, {"file": "clive-cussler-the-mediterranean-caper-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1996, "source": "https://pictures.abebooks.com/isbn/9780684826905-us.jpg"}], "Clive Cussler::Iceberg": [{"file": "clive-cussler-iceberg-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1975, "source": "https://pictures.abebooks.com/isbn/9780396071853-us.jpg"}, {"file": "clive-cussler-iceberg-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1977, "source": "https://pictures.abebooks.com/isbn/9780553110623-us.jpg"}], "Clive Cussler::Raise the Titanic!": [{"file": "clive-cussler-raise-the-titanic-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1976, "source": "https://pictures.abebooks.com/isbn/9780670589333-us.jpg"}, {"file": "clive-cussler-raise-the-titanic-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1977, "source": "https://pictures.abebooks.com/isbn/9780553108880-us.jpg"}], "Clive Cussler::Vixen 03": [{"file": "clive-cussler-vixen-03-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1978, "source": "https://pictures.abebooks.com/isbn/9780670747412-us.jpg"}, {"file": "clive-cussler-vixen-03-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1979, "source": "https://pictures.abebooks.com/isbn/9780553128109-us.jpg"}], "Clive Cussler::Night Probe!": [{"file": "clive-cussler-night-probe-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1981, "source": "https://pictures.abebooks.com/isbn/9780553050042-us.jpg"}, {"file": "clive-cussler-night-probe-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1982, "source": "https://pictures.abebooks.com/isbn/9780553206630-us.jpg"}], "Clive Cussler::Pacific Vortex!": [{"file": "clive-cussler-pacific-vortex-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1983, "source": "https://pictures.abebooks.com/isbn/9780553228663-us.jpg"}, {"file": "clive-cussler-pacific-vortex-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2000, "source": "https://pictures.abebooks.com/isbn/9781893205284-us.jpg"}], "Clive Cussler::Deep Six": [{"file": "clive-cussler-deep-six-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1984, "source": "https://pictures.abebooks.com/isbn/9780671503734-us.jpg"}, {"file": "clive-cussler-deep-six-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1985, "source": "https://pictures.abebooks.com/isbn/9780671557973-us.jpg"}], "Clive Cussler::Cyclops": [{"file": "clive-cussler-cyclops-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1986, "source": "https://pictures.abebooks.com/isbn/9780671503741-us.jpg"}, {"file": "clive-cussler-cyclops-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1986, "source": "https://pictures.abebooks.com/isbn/9780671631840-us.jpg"}], "Clive Cussler::Treasure": [{"file": "clive-cussler-treasure-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1988, "source": "https://pictures.abebooks.com/isbn/9780671626136-us.jpg"}, {"file": "clive-cussler-treasure-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1988, "source": "https://pictures.abebooks.com/isbn/9780671671136-us.jpg"}], "Clive Cussler::Dragon": [{"file": "clive-cussler-dragon-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1990, "source": "https://pictures.abebooks.com/isbn/9780671626198-us.jpg"}, {"file": "clive-cussler-dragon-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1991, "source": "https://pictures.abebooks.com/isbn/9780671742768-us.jpg"}], "Clive Cussler::Sahara": [{"file": "clive-cussler-sahara-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1992, "source": "https://pictures.abebooks.com/isbn/9780671681555-us.jpg"}, {"file": "clive-cussler-sahara-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1993, "source": "https://pictures.abebooks.com/isbn/9780671867317-us.jpg"}], "Clive Cussler::Inca Gold": [{"file": "clive-cussler-inca-gold-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1994, "source": "https://pictures.abebooks.com/isbn/9780671681562-us.jpg"}, {"file": "clive-cussler-inca-gold-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1995, "source": "https://pictures.abebooks.com/isbn/9780671519810-us.jpg"}], "Clive Cussler::Shock Wave": [{"file": "clive-cussler-shock-wave-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1996, "source": "https://pictures.abebooks.com/isbn/9780684802978-us.jpg"}, {"file": "clive-cussler-shock-wave-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1996, "source": "https://pictures.abebooks.com/isbn/9780671000301-us.jpg"}], "Clive Cussler::Flood Tide": [{"file": "clive-cussler-flood-tide-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1997, "source": "https://pictures.abebooks.com/isbn/9780684802985-us.jpg"}, {"file": "clive-cussler-flood-tide-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1998, "source": "https://pictures.abebooks.com/isbn/9780671000318-us.jpg"}], "Clive Cussler::Atlantis Found": [{"file": "clive-cussler-atlantis-found-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1999, "source": "https://pictures.abebooks.com/isbn/9780399145889-us.jpg"}, {"file": "clive-cussler-atlantis-found-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2001, "source": "https://pictures.abebooks.com/isbn/9780425177174-us.jpg"}], "Clive Cussler::Serpent": [{"file": "clive-cussler-serpent-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2000, "source": "https://pictures.abebooks.com/isbn/9780671026684-us-300.jpg"}], "Clive Cussler::Blue Gold": [{"file": "clive-cussler-blue-gold-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2001, "source": "https://pictures.abebooks.com/isbn/9780743418225-us-300.jpg"}], "Clive Cussler::Valhalla Rising": [{"file": "clive-cussler-valhalla-rising-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2001, "source": "https://pictures.abebooks.com/isbn/9780399147876-us.jpg"}, {"file": "clive-cussler-valhalla-rising-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2002, "source": "https://pictures.abebooks.com/isbn/9780425185711-us.jpg"}], "Clive Cussler::Fire Ice": [{"file": "clive-cussler-fire-ice-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2002, "source": "https://pictures.abebooks.com/isbn/9780399148729-us-300.jpg"}, {"file": "clive-cussler-fire-ice-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2003, "source": "https://pictures.abebooks.com/isbn/9780425190647-us-300.jpg"}], "Clive Cussler::Golden Buddha": [{"file": "clive-cussler-golden-buddha-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2007, "source": "https://pictures.abebooks.com/isbn/9780425218181-us.jpg"}], "Clive Cussler::Trojan Odyssey": [{"file": "clive-cussler-trojan-odyssey-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2003, "source": "https://pictures.abebooks.com/isbn/9780399150807-us.jpg"}, {"file": "clive-cussler-trojan-odyssey-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2004, "source": "https://pictures.abebooks.com/isbn/9780425199329-us.jpg"}], "Clive Cussler::White Death": [{"file": "clive-cussler-white-death-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2003, "source": "https://pictures.abebooks.com/isbn/9780399150418-us-300.jpg"}, {"file": "clive-cussler-white-death-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2004, "source": "https://pictures.abebooks.com/isbn/9780425195451-us-300.jpg"}], "Clive Cussler::Black Wind": [{"file": "clive-cussler-black-wind-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2004, "source": "https://pictures.abebooks.com/isbn/9780399152597-us.jpg"}, {"file": "clive-cussler-black-wind-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2006, "source": "https://pictures.abebooks.com/isbn/9780425204238-us.jpg"}], "Clive Cussler::Lost City": [{"file": "clive-cussler-lost-city-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2004, "source": "https://pictures.abebooks.com/isbn/9780399151774-us-300.jpg"}, {"file": "clive-cussler-lost-city-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2005, "source": "https://pictures.abebooks.com/isbn/9780425204191-us-300.jpg"}], "Clive Cussler::Sacred Stone": [{"file": "clive-cussler-sacred-stone-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2008, "source": "https://pictures.abebooks.com/isbn/9780425201022-us.jpg"}], "Clive Cussler::Dark Watch": [{"file": "clive-cussler-dark-watch-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2011, "source": "https://pictures.abebooks.com/isbn/9780425226278-us.jpg"}], "Clive Cussler::Polar Shift": [{"file": "clive-cussler-polar-shift-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2005, "source": "https://pictures.abebooks.com/isbn/9780399152719-us-300.jpg"}, {"file": "clive-cussler-polar-shift-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2007, "source": "https://pictures.abebooks.com/isbn/9780425210482-us-300.jpg"}], "Clive Cussler::Skeleton Coast": [{"file": "clive-cussler-skeleton-coast-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2012, "source": "https://pictures.abebooks.com/isbn/9780425245712-us.jpg"}], "Clive Cussler::Treasure of Khan": [{"file": "clive-cussler-treasure-of-khan-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2006, "source": "https://pictures.abebooks.com/isbn/9780399153693-us.jpg"}, {"file": "clive-cussler-treasure-of-khan-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2007, "source": "https://pictures.abebooks.com/isbn/9780425218235-us.jpg"}], "Clive Cussler::The Chase": [{"file": "clive-cussler-the-chase-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2007, "source": "https://pictures.abebooks.com/isbn/9780399154386-us.jpg"}, {"file": "clive-cussler-the-chase-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2008, "source": "https://pictures.abebooks.com/isbn/9780425224427-us.jpg"}], "Clive Cussler::The Navigator": [{"file": "clive-cussler-the-navigator-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2007, "source": "https://pictures.abebooks.com/isbn/9780399154195-us-300.jpg"}, {"file": "clive-cussler-the-navigator-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2008, "source": "https://pictures.abebooks.com/isbn/9780425222362-us-300.jpg"}], "Clive Cussler::Arctic Drift": [{"file": "clive-cussler-arctic-drift-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2008, "source": "https://pictures.abebooks.com/isbn/9780399155291-us.jpg"}, {"file": "clive-cussler-arctic-drift-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2009, "source": "https://pictures.abebooks.com/isbn/9780425231456-us.jpg"}], "Clive Cussler::Plague Ship": [{"file": "clive-cussler-plague-ship-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2008, "source": "https://pictures.abebooks.com/isbn/9780399154973-us.jpg"}, {"file": "clive-cussler-plague-ship-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2009, "source": "https://pictures.abebooks.com/isbn/9780425226698-us.jpg"}], "Clive Cussler::Corsair": [{"file": "clive-cussler-corsair-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2009, "source": "https://pictures.abebooks.com/isbn/9780399155390-us.jpg"}, {"file": "clive-cussler-corsair-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2010, "source": "https://pictures.abebooks.com/isbn/9780425233290-us.jpg"}], "Clive Cussler::Medusa": [{"file": "clive-cussler-medusa-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2009, "source": "https://pictures.abebooks.com/isbn/9780399155659-us.jpg"}, {"file": "clive-cussler-medusa-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2010, "source": "https://pictures.abebooks.com/isbn/9780425235096-us.jpg"}], "Clive Cussler::Spartan Gold": [{"file": "clive-cussler-spartan-gold-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2009, "source": "https://pictures.abebooks.com/isbn/9780399156427-us.jpg"}, {"file": "clive-cussler-spartan-gold-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2010, "source": "https://pictures.abebooks.com/isbn/9780425236291-us.jpg"}], "Clive Cussler::The Wrecker": [{"file": "clive-cussler-the-wrecker-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2009, "source": "https://pictures.abebooks.com/isbn/9780399155994-us._SL300_.jpg"}, {"file": "clive-cussler-the-wrecker-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2010, "source": "https://pictures.abebooks.com/isbn/9780425237700-us.jpg"}], "Clive Cussler::Crescent Dawn": [{"file": "clive-cussler-crescent-dawn-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2010, "source": "https://pictures.abebooks.com/isbn/9780399157141-us.jpg"}, {"file": "clive-cussler-crescent-dawn-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2011, "source": "https://pictures.abebooks.com/isbn/9780425242391-us.jpg"}], "Clive Cussler::Lost Empire": [{"file": "clive-cussler-lost-empire-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2010, "source": "https://pictures.abebooks.com/isbn/9780399156762-us.jpg"}, {"file": "clive-cussler-lost-empire-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2011, "source": "https://pictures.abebooks.com/isbn/9780425243619-us.jpg"}], "Clive Cussler::The Silent Sea": [{"file": "clive-cussler-the-silent-sea-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2010, "source": "https://pictures.abebooks.com/isbn/9780399156250-us.jpg"}, {"file": "clive-cussler-the-silent-sea-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2011, "source": "https://pictures.abebooks.com/isbn/9780425240083-us.jpg"}], "Clive Cussler::The Spy": [{"file": "clive-cussler-the-spy-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2010, "source": "https://pictures.abebooks.com/isbn/9780399156434-us.jpg"}, {"file": "clive-cussler-the-spy-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2011, "source": "https://pictures.abebooks.com/isbn/9780425241752-us.jpg"}], "Clive Cussler::Devil's Gate": [{"file": "clive-cussler-devils-gate-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2011, "source": "https://pictures.abebooks.com/isbn/9780399157820-us.jpg"}, {"file": "clive-cussler-devils-gate-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2012, "source": "https://pictures.abebooks.com/isbn/9780425246764-us.jpg"}], "Clive Cussler::The Jungle": [{"file": "clive-cussler-the-jungle-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2011, "source": "https://pictures.abebooks.com/isbn/9780399157042-us.jpg"}, {"file": "clive-cussler-the-jungle-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2012, "source": "https://pictures.abebooks.com/isbn/9780425246542-us.jpg"}], "Clive Cussler::The Kingdom": [{"file": "clive-cussler-the-kingdom-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2011, "source": "https://pictures.abebooks.com/isbn/9780399157424-us.jpg"}, {"file": "clive-cussler-the-kingdom-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2012, "source": "https://pictures.abebooks.com/isbn/9780425248089-us.jpg"}], "Clive Cussler::The Race": [{"file": "clive-cussler-the-race-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2011, "source": "https://pictures.abebooks.com/isbn/9780399157813-us.jpg"}, {"file": "clive-cussler-the-race-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2012, "source": "https://pictures.abebooks.com/isbn/9780425250440-us.jpg"}], "Clive Cussler::Poseidon's Arrow": [{"file": "clive-cussler-poseidons-arrow-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2012, "source": "https://pictures.abebooks.com/isbn/9780399162923-us.jpg"}, {"file": "clive-cussler-poseidons-arrow-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2013, "source": "https://pictures.abebooks.com/isbn/9780425265055-us.jpg"}], "Clive Cussler::The Storm": [{"file": "clive-cussler-the-storm-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2012, "source": "https://pictures.abebooks.com/isbn/9780399160134-us.jpg"}, {"file": "clive-cussler-the-storm-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2013, "source": "https://pictures.abebooks.com/isbn/9780425259658-us.jpg"}], "Clive Cussler::The Thief": [{"file": "clive-cussler-the-thief-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2012, "source": "https://pictures.abebooks.com/isbn/9780399158612-us.jpg"}, {"file": "clive-cussler-the-thief-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2013, "source": "https://pictures.abebooks.com/isbn/9780425259290-us.jpg"}], "Clive Cussler::The Tombs": [{"file": "clive-cussler-the-tombs-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2012, "source": "https://pictures.abebooks.com/isbn/9780399159268-us.jpg"}, {"file": "clive-cussler-the-tombs-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2013, "source": "https://pictures.abebooks.com/isbn/9780425265079-us.jpg"}], "Clive Cussler::Mirage": [{"file": "clive-cussler-mirage-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2013, "source": "https://pictures.abebooks.com/isbn/9780399158087-us.jpg"}, {"file": "clive-cussler-mirage-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2014, "source": "https://pictures.abebooks.com/isbn/9780425250631-us.jpg"}], "Clive Cussler::The Mayan Secrets": [{"file": "clive-cussler-the-mayan-secrets-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2013, "source": "https://pictures.abebooks.com/isbn/9780399162497-us.jpg"}, {"file": "clive-cussler-the-mayan-secrets-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2014, "source": "https://pictures.abebooks.com/isbn/9780425270165-us.jpg"}], "Clive Cussler::The Striker": [{"file": "clive-cussler-the-striker-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2013, "source": "https://pictures.abebooks.com/isbn/9780399161773-us.jpg"}, {"file": "clive-cussler-the-striker-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2014, "source": "https://pictures.abebooks.com/isbn/9780425264683-us.jpg"}], "Clive Cussler::Zero Hour": [{"file": "clive-cussler-zero-hour-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2013, "source": "https://pictures.abebooks.com/isbn/9780399162503-us.jpg"}, {"file": "clive-cussler-zero-hour-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2014, "source": "https://pictures.abebooks.com/isbn/9780425267776-us.jpg"}], "Clive Cussler::Ghost Ship": [{"file": "clive-cussler-ghost-ship-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2014, "source": "https://pictures.abebooks.com/isbn/9780399167317-us.jpg"}, {"file": "clive-cussler-ghost-ship-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2015, "source": "https://pictures.abebooks.com/isbn/9780425275146-us.jpg"}], "Clive Cussler::Havana Storm": [{"file": "clive-cussler-havana-storm-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2014, "source": "https://pictures.abebooks.com/isbn/9780399172922-us.jpg"}, {"file": "clive-cussler-havana-storm-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2015, "source": "https://pictures.abebooks.com/isbn/9780425279168-us.jpg"}], "Clive Cussler::The Bootlegger": [{"file": "clive-cussler-the-bootlegger-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2014, "source": "https://pictures.abebooks.com/isbn/9780399167294-us.jpg"}, {"file": "clive-cussler-the-bootlegger-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2015, "source": "https://pictures.abebooks.com/isbn/9780425272817-us.jpg"}], "Clive Cussler::The Eye of Heaven": [{"file": "clive-cussler-the-eye-of-heaven-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2014, "source": "https://pictures.abebooks.com/isbn/9780399167300-us.jpg"}, {"file": "clive-cussler-the-eye-of-heaven-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2015, "source": "https://pictures.abebooks.com/isbn/9780425275177-us.jpg"}], "Clive Cussler::Piranha": [{"file": "clive-cussler-piranha-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2015, "source": "https://pictures.abebooks.com/isbn/9780399167324-us.jpg"}, {"file": "clive-cussler-piranha-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2016, "source": "https://pictures.abebooks.com/isbn/9780425280188-us.jpg"}], "Clive Cussler::The Assassin": [{"file": "clive-cussler-the-assassin-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2015, "source": "https://pictures.abebooks.com/isbn/9780399171758-us.jpg"}, {"file": "clive-cussler-the-assassin-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2016, "source": "https://pictures.abebooks.com/isbn/9780425280171-us.jpg"}], "Clive Cussler::The Pharaoh's Secret": [{"file": "clive-cussler-the-pharaohs-secret-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2015, "source": "https://pictures.abebooks.com/isbn/9780399174117-us.jpg"}, {"file": "clive-cussler-the-pharaohs-secret-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2016, "source": "https://pictures.abebooks.com/isbn/9780735215252-us.jpg"}], "Clive Cussler::The Solomon Curse": [{"file": "clive-cussler-the-solomon-curse-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2015, "source": "https://pictures.abebooks.com/isbn/9780399174322-us.jpg"}, {"file": "clive-cussler-the-solomon-curse-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2016, "source": "https://pictures.abebooks.com/isbn/9780399574252-us.jpg"}], "Clive Cussler::Odessa Sea": [{"file": "clive-cussler-odessa-sea-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2016, "source": "https://pictures.abebooks.com/isbn/9780399575518-us.jpg"}, {"file": "clive-cussler-odessa-sea-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2017, "source": "https://pictures.abebooks.com/isbn/9780399575532-us.jpg"}], "Clive Cussler::Pirate": [{"file": "clive-cussler-pirate-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2016, "source": "https://pictures.abebooks.com/isbn/9780399183973-us.jpg"}, {"file": "clive-cussler-pirate-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2017, "source": "https://pictures.abebooks.com/isbn/9780399183980-us.jpg"}], "Clive Cussler::The Emperor's Revenge": [{"file": "clive-cussler-the-emperors-revenge-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2016, "source": "https://pictures.abebooks.com/isbn/9780399175961-us.jpg"}, {"file": "clive-cussler-the-emperors-revenge-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2017, "source": "https://pictures.abebooks.com/isbn/9780735215368-us.jpg"}], "Clive Cussler::The Gangster": [{"file": "clive-cussler-the-gangster-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2016, "source": "https://pictures.abebooks.com/isbn/9780399175954-us.jpg"}, {"file": "clive-cussler-the-gangster-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2017, "source": "https://pictures.abebooks.com/isbn/9780399185229-us.jpg"}], "Clive Cussler::Nighthawk": [{"file": "clive-cussler-nighthawk-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2017, "source": "https://pictures.abebooks.com/isbn/9780399184017-us.jpg"}, {"file": "clive-cussler-nighthawk-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2018, "source": "https://pictures.abebooks.com/isbn/9780399184024-us.jpg"}], "Clive Cussler::The Cutthroat": [{"file": "clive-cussler-the-cutthroat-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2017, "source": "https://pictures.abebooks.com/isbn/9780399575600-us.jpg"}, {"file": "clive-cussler-the-cutthroat-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2018, "source": "https://pictures.abebooks.com/isbn/9780399575624-us.jpg"}], "Clive Cussler::The Romanov Ransom": [{"file": "clive-cussler-the-romanov-ransom-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2017, "source": "https://pictures.abebooks.com/isbn/9780399575549-us.jpg"}, {"file": "clive-cussler-the-romanov-ransom-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2018, "source": "https://pictures.abebooks.com/isbn/9780399575563-us.jpg"}], "Clive Cussler::Typhoon Fury": [{"file": "clive-cussler-typhoon-fury-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2017, "source": "https://pictures.abebooks.com/isbn/9780399575570-us.jpg"}, {"file": "clive-cussler-typhoon-fury-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2018, "source": "https://pictures.abebooks.com/isbn/9780399575594-us.jpg"}], "Clive Cussler::Sea of Greed": [{"file": "clive-cussler-sea-of-greed-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2018, "source": "https://pictures.abebooks.com/isbn/9780735219021-us.jpg"}, {"file": "clive-cussler-sea-of-greed-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2019, "source": "https://pictures.abebooks.com/isbn/9780735219045-us.jpg"}], "Clive Cussler::Shadow Tyrants": [{"file": "clive-cussler-shadow-tyrants-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2018, "source": "https://pictures.abebooks.com/isbn/9780735219069-us.jpg"}, {"file": "clive-cussler-shadow-tyrants-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2019, "source": "https://pictures.abebooks.com/isbn/9780735219083-us.jpg"}], "Clive Cussler::The Gray Ghost": [{"file": "clive-cussler-the-gray-ghost-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2018, "source": "https://pictures.abebooks.com/isbn/9780735218734-us.jpg"}, {"file": "clive-cussler-the-gray-ghost-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2019, "source": "https://pictures.abebooks.com/isbn/9780735218987-us.jpg"}], "Clive Cussler::The Rising Sea": [{"file": "clive-cussler-the-rising-sea-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2018, "source": "https://pictures.abebooks.com/isbn/9780735215535-us.jpg"}, {"file": "clive-cussler-the-rising-sea-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2019, "source": "https://pictures.abebooks.com/isbn/9780735215559-us.jpg"}], "Clive Cussler::Celtic Empire": [{"file": "clive-cussler-celtic-empire-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2019, "source": "https://pictures.abebooks.com/isbn/9780735218994-us.jpg"}, {"file": "clive-cussler-celtic-empire-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2020, "source": "https://pictures.abebooks.com/isbn/9780735219014-us.jpg"}], "Clive Cussler::Final Option": [{"file": "clive-cussler-final-option-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2019, "source": "https://pictures.abebooks.com/isbn/9780525541813-us.jpg"}, {"file": "clive-cussler-final-option-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2020, "source": "https://pictures.abebooks.com/isbn/9780525541837-us.jpg"}], "Clive Cussler::The Oracle": [{"file": "clive-cussler-the-oracle-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2019, "source": "https://pictures.abebooks.com/isbn/9780525539612-us.jpg"}, {"file": "clive-cussler-the-oracle-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2020, "source": "https://pictures.abebooks.com/isbn/9780525539636-us.jpg"}], "Clive Cussler::The Titanic Secret": [{"file": "clive-cussler-the-titanic-secret-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2019, "source": "https://pictures.abebooks.com/isbn/9780735217263-us.jpg"}, {"file": "clive-cussler-the-titanic-secret-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2020, "source": "https://pictures.abebooks.com/isbn/9780735217287-us.jpg"}], "Clive Cussler::Journey of the Pharaohs": [{"file": "clive-cussler-journey-of-the-pharaohs-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2020, "source": "https://pictures.abebooks.com/isbn/9780593083086-us.jpg"}, {"file": "clive-cussler-journey-of-the-pharaohs-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2021, "source": "https://pictures.abebooks.com/isbn/9780593083109-us.jpg"}], "Clive Cussler::Marauder": [{"file": "clive-cussler-marauder-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2020, "source": "https://pictures.abebooks.com/isbn/9780593087916-us.jpg"}, {"file": "clive-cussler-marauder-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2021, "source": "https://pictures.abebooks.com/isbn/9780593087930-us.jpg"}], "Clive Cussler::Wrath of Poseidon": [{"file": "clive-cussler-wrath-of-poseidon-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2020, "source": "https://pictures.abebooks.com/isbn/9780593087886-us.jpg"}, {"file": "clive-cussler-wrath-of-poseidon-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2021, "source": "https://pictures.abebooks.com/isbn/9780593087909-us.jpg"}], "Clive Cussler::Fast Ice": [{"file": "clive-cussler-fast-ice-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2021, "source": "https://pictures.abebooks.com/isbn/9780593327869-us.jpg"}, {"file": "clive-cussler-fast-ice-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2022, "source": "https://pictures.abebooks.com/isbn/9780593327883-us.jpg"}], "Clive Cussler::The Devil's Sea": [{"file": "clive-cussler-the-devils-sea-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2021, "source": "https://pictures.abebooks.com/isbn/9780593419649-us.jpg"}, {"file": "clive-cussler-the-devils-sea-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2022, "source": "https://pictures.abebooks.com/isbn/9780593419663-us.jpg"}], "Clive Cussler::The Saboteurs": [{"file": "clive-cussler-the-saboteurs-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2021, "source": "https://pictures.abebooks.com/isbn/9780593191224-us.jpg"}, {"file": "clive-cussler-the-saboteurs-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2022, "source": "https://pictures.abebooks.com/isbn/9780593191248-us.jpg"}], "Clive Cussler::Dark Vector": [{"file": "clive-cussler-dark-vector-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2022, "source": "https://pictures.abebooks.com/isbn/9780593419670-us.jpg"}, {"file": "clive-cussler-dark-vector-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2023, "source": "https://pictures.abebooks.com/isbn/9780593419694-us.jpg"}], "Clive Cussler::Hellburner": [{"file": "clive-cussler-hellburner-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2022, "source": "https://pictures.abebooks.com/isbn/9780593540640-us.jpg"}, {"file": "clive-cussler-hellburner-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2023, "source": "https://pictures.abebooks.com/isbn/9780593540664-us.jpg"}], "Clive Cussler::The Sea Wolves": [{"file": "clive-cussler-the-sea-wolves-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2022, "source": "https://pictures.abebooks.com/isbn/9780593421987-us.jpg"}, {"file": "clive-cussler-the-sea-wolves-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2023, "source": "https://pictures.abebooks.com/isbn/9780593422007-us.jpg"}], "Clive Cussler::Condor's Fury": [{"file": "clive-cussler-condors-fury-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2023, "source": "https://pictures.abebooks.com/isbn/9780593543979-us.jpg"}, {"file": "clive-cussler-condors-fury-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2024, "source": "https://pictures.abebooks.com/isbn/9780593543993-us.jpg"}], "Clive Cussler::Fire Strike": [{"file": "clive-cussler-fire-strike-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2023, "source": "https://pictures.abebooks.com/isbn/9780593543931-us.jpg"}, {"file": "clive-cussler-fire-strike-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2024, "source": "https://pictures.abebooks.com/isbn/9780593543955-us.jpg"}], "Clive Cussler::The Corsican Shadow": [{"file": "clive-cussler-the-corsican-shadow-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2023, "source": "https://pictures.abebooks.com/isbn/9780593544174-us.jpg"}, {"file": "clive-cussler-the-corsican-shadow-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2024, "source": "https://pictures.abebooks.com/isbn/9780593544198-us.jpg"}], "Clive Cussler::Desolation Code": [{"file": "clive-cussler-desolation-code-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2024, "source": "https://pictures.abebooks.com/isbn/9780593719206-us.jpg"}, {"file": "clive-cussler-desolation-code-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2025, "source": "https://pictures.abebooks.com/isbn/9780593719237-us.jpg"}], "Clive Cussler::Ghost Soldier": [{"file": "clive-cussler-ghost-soldier-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2024, "source": "https://pictures.abebooks.com/isbn/9780593719244-us.jpg"}, {"file": "clive-cussler-ghost-soldier-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2025, "source": "https://pictures.abebooks.com/isbn/9780593719275-us.jpg"}], "Clive Cussler::The Heist": [{"file": "clive-cussler-the-heist-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2024, "source": "https://pictures.abebooks.com/isbn/9780593713587-us.jpg"}, {"file": "clive-cussler-the-heist-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2025, "source": "https://pictures.abebooks.com/isbn/9780593713600-us.jpg"}], "Clive Cussler::Quantum Tempest": [{"file": "clive-cussler-quantum-tempest-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2025, "source": "https://pictures.abebooks.com/isbn/9798217044269-us.jpg"}, {"file": "clive-cussler-quantum-tempest-paperback.jpg", "format": "paperback", "label": "Trade", "year": 2026, "source": "https://pictures.abebooks.com/isbn/9798217044283-us.jpg"}], "Clive Cussler::The Iron Storm": [{"file": "clive-cussler-the-iron-storm-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2025, "source": "https://pictures.abebooks.com/isbn/9780593853566-us.jpg"}, {"file": "clive-cussler-the-iron-storm-paperback.jpg", "format": "paperback", "label": "Trade", "year": 2026, "source": "https://pictures.abebooks.com/isbn/9780593853580-us.jpg"}], "Clive Cussler::Cold Fire": [{"file": "clive-cussler-cold-fire-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2026, "source": "https://pictures.abebooks.com/isbn/9798217184972-us.jpg"}], "Clive Cussler::Obsidian Sky": [{"file": "clive-cussler-obsidian-sky-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2026, "source": "https://pictures.abebooks.com/isbn/9798217185016-us.jpg"}]});

// Robert A. Heinlein first-edition covers (ISFDB publication records).
Object.assign(bookCovers, {"Robert A. Heinlein::Rocket Ship Galileo": [{"file": "robert-a-heinlein-rocket-ship-galileo-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1947, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?28404"}, {"file": "robert-a-heinlein-rocket-ship-galileo-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1970, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?163811"}], "Robert A. Heinlein::Beyond This Horizon": [{"file": "robert-a-heinlein-beyond-this-horizon-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1948, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?4420"}, {"file": "robert-a-heinlein-beyond-this-horizon-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1960, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?263255"}], "Robert A. Heinlein::Space Cadet": [{"file": "robert-a-heinlein-space-cadet-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1948, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?31381"}, {"file": "robert-a-heinlein-space-cadet-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1971, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?87745"}], "Robert A. Heinlein::Red Planet": [{"file": "robert-a-heinlein-red-planet-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1949, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?87512"}, {"file": "robert-a-heinlein-red-planet-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1971, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?255023"}], "Robert A. Heinlein::Sixth Column": [{"file": "robert-a-heinlein-sixth-column-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1949, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?30657"}, {"file": "robert-a-heinlein-sixth-column-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1951, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?38053"}], "Robert A. Heinlein::Farmer in the Sky": [{"file": "robert-a-heinlein-farmer-in-the-sky-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1950, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?13260"}, {"file": "robert-a-heinlein-farmer-in-the-sky-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1968, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?87417"}], "Robert A. Heinlein::The Puppet Masters": [{"file": "robert-a-heinlein-the-puppet-masters-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1951, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?45725"}, {"file": "robert-a-heinlein-the-puppet-masters-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1952, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?172371"}], "Robert A. Heinlein::Between Planets": [{"file": "robert-a-heinlein-between-planets-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1951, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?4253"}, {"file": "robert-a-heinlein-between-planets-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1971, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?114491"}], "Robert A. Heinlein::The Rolling Stones": [{"file": "robert-a-heinlein-the-rolling-stones-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1952, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?46332"}, {"file": "robert-a-heinlein-the-rolling-stones-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1970, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?263790"}], "Robert A. Heinlein::Starman Jones": [{"file": "robert-a-heinlein-starman-jones-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1953, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?286516"}, {"file": "robert-a-heinlein-starman-jones-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1967, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?163781"}], "Robert A. Heinlein::The Star Beast": [{"file": "robert-a-heinlein-the-star-beast-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1954, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?76001"}, {"file": "robert-a-heinlein-the-star-beast-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1970, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?89739"}], "Robert A. Heinlein::Tunnel in the Sky": [{"file": "robert-a-heinlein-tunnel-in-the-sky-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1955, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?218313"}, {"file": "robert-a-heinlein-tunnel-in-the-sky-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1970, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?244949"}], "Robert A. Heinlein::Double Star": [{"file": "robert-a-heinlein-double-star-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1956, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?212841"}, {"file": "robert-a-heinlein-double-star-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1957, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?172291"}], "Robert A. Heinlein::Time for the Stars": [{"file": "robert-a-heinlein-time-for-the-stars-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1956, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?258591"}, {"file": "robert-a-heinlein-time-for-the-stars-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1971, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?264520"}], "Robert A. Heinlein::The Door into Summer": [{"file": "robert-a-heinlein-the-door-into-summer-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1957, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?38605"}, {"file": "robert-a-heinlein-the-door-into-summer-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1959, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?172281"}], "Robert A. Heinlein::Citizen of the Galaxy": [{"file": "robert-a-heinlein-citizen-of-the-galaxy-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1957, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?87471"}, {"file": "robert-a-heinlein-citizen-of-the-galaxy-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1971, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?264522"}], "Robert A. Heinlein::Methuselah's Children": [{"file": "robert-a-heinlein-methuselah-s-children-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1958, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?22050"}, {"file": "robert-a-heinlein-methuselah-s-children-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1960, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?79516"}], "Robert A. Heinlein::Have Space Suit - Will Travel": [{"file": "robert-a-heinlein-have-space-suit-will-travel-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1958, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?255751"}, {"file": "robert-a-heinlein-have-space-suit-will-travel-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1971, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?16522"}], "Robert A. Heinlein::Starship Troopers": [{"file": "robert-a-heinlein-starship-troopers-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1959, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?286493"}, {"file": "robert-a-heinlein-starship-troopers-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1961, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?263825"}], "Robert A. Heinlein::Stranger in a Strange Land": [{"file": "robert-a-heinlein-stranger-in-a-strange-land-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1961, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?260400"}, {"file": "robert-a-heinlein-stranger-in-a-strange-land-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1962, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?172401"}], "Robert A. Heinlein::Podkayne of Mars": [{"file": "robert-a-heinlein-podkayne-of-mars-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1963, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?286425"}, {"file": "robert-a-heinlein-podkayne-of-mars-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1964, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?26356"}], "Robert A. Heinlein::Glory Road": [{"file": "robert-a-heinlein-glory-road-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1963, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?15551"}, {"file": "robert-a-heinlein-glory-road-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1964, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?15552"}], "Robert A. Heinlein::Orphans of the Sky": [{"file": "robert-a-heinlein-orphans-of-the-sky-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1964, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?256418"}, {"file": "robert-a-heinlein-orphans-of-the-sky-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1965, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?230041"}], "Robert A. Heinlein::Farnham's Freehold": [{"file": "robert-a-heinlein-farnham-s-freehold-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1964, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?13265"}, {"file": "robert-a-heinlein-farnham-s-freehold-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1965, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?13266"}], "Robert A. Heinlein::The Moon Is a Harsh Mistress": [{"file": "robert-a-heinlein-the-moon-is-a-harsh-mistress-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1966, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?84934"}, {"file": "robert-a-heinlein-the-moon-is-a-harsh-mistress-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1968, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?268531"}], "Robert A. Heinlein::I Will Fear No Evil": [{"file": "robert-a-heinlein-i-will-fear-no-evil-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1970, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?212873"}, {"file": "robert-a-heinlein-i-will-fear-no-evil-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1971, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?172301"}], "Robert A. Heinlein::Time Enough for Love": [{"file": "robert-a-heinlein-time-enough-for-love-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1973, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?51452"}, {"file": "robert-a-heinlein-time-enough-for-love-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1974, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?295098"}], "Robert A. Heinlein::The Number of the Beast": [{"file": "robert-a-heinlein-the-number-of-the-beast-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1980, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?44768"}, {"file": "robert-a-heinlein-the-number-of-the-beast-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1982, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?290881"}], "Robert A. Heinlein::Friday": [{"file": "robert-a-heinlein-friday-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1982, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?14679"}, {"file": "robert-a-heinlein-friday-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1983, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?263375"}], "Robert A. Heinlein::Job: A Comedy of Justice": [{"file": "robert-a-heinlein-job-a-comedy-of-justice-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1984, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?19016"}, {"file": "robert-a-heinlein-job-a-comedy-of-justice-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1985, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?19014"}], "Robert A. Heinlein::The Cat Who Walks Through Walls": [{"file": "robert-a-heinlein-the-cat-who-walks-through-walls-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1985, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?36840"}, {"file": "robert-a-heinlein-the-cat-who-walks-through-walls-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1986, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?36834"}], "Robert A. Heinlein::To Sail Beyond the Sunset": [{"file": "robert-a-heinlein-to-sail-beyond-the-sunset-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1987, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?51804"}, {"file": "robert-a-heinlein-to-sail-beyond-the-sunset-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1988, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?51801"}], "Robert A. Heinlein::For Us, the Living": [{"file": "robert-a-heinlein-for-us-the-living-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2003, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?14174"}, {"file": "robert-a-heinlein-for-us-the-living-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2004, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?307951"}], "Robert A. Heinlein::Variable Star": [{"file": "robert-a-heinlein-variable-star-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2006, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?85719"}, {"file": "robert-a-heinlein-variable-star-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2007, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?220033"}], "Robert A. Heinlein::The Pursuit of the Pankera": [{"file": "robert-a-heinlein-the-pursuit-of-the-pankera-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2020, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?759065"}, {"file": "robert-a-heinlein-the-pursuit-of-the-pankera-paperback.jpg", "format": "paperback", "label": "Trade", "year": 2021, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?825051"}], "Robert A. Heinlein::Waldo & Magic, Inc.": [{"file": "robert-a-heinlein-waldo-magic-inc-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1950, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?53635"}, {"file": "robert-a-heinlein-waldo-magic-inc-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1963, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?263839"}], "Robert A. Heinlein::The Man Who Sold the Moon": [{"file": "robert-a-heinlein-the-man-who-sold-the-moon-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1950, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?43803"}, {"file": "robert-a-heinlein-the-man-who-sold-the-moon-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1951, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?43804"}], "Robert A. Heinlein::The Green Hills of Earth": [{"file": "robert-a-heinlein-the-green-hills-of-earth-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1951, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?41070"}, {"file": "robert-a-heinlein-the-green-hills-of-earth-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1952, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?75975"}], "Robert A. Heinlein::Assignment in Eternity": [{"file": "robert-a-heinlein-assignment-in-eternity-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1953, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?3239"}, {"file": "robert-a-heinlein-assignment-in-eternity-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1954, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?172271"}], "Robert A. Heinlein::Revolt in 2100": [{"file": "robert-a-heinlein-revolt-in-2100-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1953, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?28087"}, {"file": "robert-a-heinlein-revolt-in-2100-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1955, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?172381"}], "Robert A. Heinlein::The Menace from Earth": [{"file": "robert-a-heinlein-the-menace-from-earth-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1959, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?44045"}, {"file": "robert-a-heinlein-the-menace-from-earth-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1962, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?229073"}], "Robert A. Heinlein::The Unpleasant Profession of Jonathan Hoag": [{"file": "robert-a-heinlein-the-unpleasant-profession-of-jonathan-hoag-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1959, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?49163"}, {"file": "robert-a-heinlein-the-unpleasant-profession-of-jonathan-hoag-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1976, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?288363"}], "Robert A. Heinlein::The Worlds of Robert A. Heinlein": [{"file": "robert-a-heinlein-the-worlds-of-robert-a-heinlein-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1966, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?50558"}], "Robert A. Heinlein::The Past Through Tomorrow": [{"file": "robert-a-heinlein-the-past-through-tomorrow-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1967, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?45125"}, {"file": "robert-a-heinlein-the-past-through-tomorrow-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1975, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?263663"}]});
Object.assign(bookCovers,{"Ray Bradbury::Dark Carnival":[{"file":"ray-bradbury-dark-carnival-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1947,"source":"https://www.vintagebooksmd.com/pages/books/15170/ray-bradbury/dark-carnival?soldItem=true"}],"Ray Bradbury::The Martian Chronicles":[{"file":"ray-bradbury-the-martian-chronicles-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1950,"source":"https://www.abebooks.com/first-edition/Martian-Chronicles-Bradbury-Ray-Doubleday-Company/31658762351/bd"},{"file":"ray-bradbury-the-martian-chronicles-paperback.jpg","format":"paperback","label":"Mass Market","year":1951,"source":"https://www.invaluable.com/auction-lot/the-martian-chronicles-ray-bradbury-paperback-1950-345-c-3124e91a5f"}],"Ray Bradbury::The Illustrated Man":[{"file":"ray-bradbury-the-illustrated-man-paperback.jpg","format":"paperback","label":"Mass Market","year":1952,"source":"https://www.jwkbooks.com/pages/books/26822/ray-bradbury/the-illustrated-man"},{"file":"ray-bradbury-the-illustrated-man-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1951,"source":"https://www.swanngalleries.com/auction-lot/bradbury-ray.-the-illustrated-man._35D4CEFBEC"}],"Ray Bradbury::Fahrenheit 451":[{"file": "ray-bradbury-fahrenheit-451-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1953, "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31685677211"}, {"file": "ray-bradbury-fahrenheit-451-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1953, "source": "https://pictures.abebooks.com/inventory/32362641097.jpg"}],"Ray Bradbury::The Golden Apples of the Sun":[{"file":"ray-bradbury-the-golden-apples-of-the-sun-paperback.jpg","format":"paperback","label":"Mass Market","year":1954,"source":"https://www.jwkbooks.com/pages/books/26823/ray-bradbury/the-golden-apples-of-the-sun"},{"file":"ray-bradbury-the-golden-apples-of-the-sun-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1953,"source":"https://www.jwkbooks.com/pages/books/29052/ray-bradbury/the-golden-apples-of-the-sun"}],"Ray Bradbury::The October Country":[{"file":"ray-bradbury-the-october-country-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1955,"source":"https://books.hyraxia.com/5562-ray-bradbury-the-october-country-ballantine-1955-first-edition-signed"},{"file":"ray-bradbury-the-october-country-paperback.jpg","format":"paperback","label":"Mass Market","year":1956,"source":"https://www.sffchronicles.com/threads/552147/"}],"Ray Bradbury::Dandelion Wine":[{"file":"ray-bradbury-dandelion-wine-paperback.jpg","format":"paperback","label":"Mass Market","year":1959,"source":"https://www.abebooks.com/servlet/BookDetailsPL?bi=31985049085"},{"file":"ray-bradbury-dandelion-wine-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1957,"source":"https://www.abebooks.com/signed-first-edition/Dandelion-Wine-BRADBURY-Ray/31724991859/bd"}],"Ray Bradbury::A Medicine for Melancholy":[{"file":"ray-bradbury-a-medicine-for-melancholy-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1959,"source":"https://www.ebay.com/itm/155477937751"},{"file":"ray-bradbury-a-medicine-for-melancholy-paperback.jpg","format":"paperback","label":"Mass Market","year":1960,"source":"https://www.downtownbrown.com/pages/books/304431/ray-bradbury/a-medicine-for-melancholy?soldItem=true"}],"Ray Bradbury::Something Wicked This Way Comes":[{"file":"ray-bradbury-something-wicked-this-way-comes-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1962,"source":"https://www.zvab.com/Wicked-Way-Comes-BRADBURY-Ray/31695495593/bd"},{"file":"ray-bradbury-something-wicked-this-way-comes-paperback.jpg","format":"paperback","label":"Mass Market","year":1963,"source":"https://www.abebooks.com/servlet/BookDetailsPL?bi=32213882399"}],"Ray Bradbury::The Machineries of Joy":[{"file": "ray-bradbury-the-machineries-of-joy-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1965, "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31924238018"}, {"file": "ray-bradbury-the-machineries-of-joy-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1964, "source": "https://www.lwcurrey.com/pages/books/162372/ray-bradbury/the-machineries-of-joy-short-stories"}]});

for (const [k,v] of Object.entries({"Ray Bradbury::Tomorrow Midnight":[{"file":"ray-bradbury-tomorrow-midnight-paperback.jpg","format":"paperback","label":"Mass Market","year":1966,"source":"https://knihobot.cz/g/8493450"}],"Ray Bradbury::Dinosaur Tales":[{"file": "ray-bradbury-dinosaur-tales-mass-market-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1984, "source": "https://raybradburyboard.com/eve/forums/a/tpc/f/3791083901/m/5491035372/xsl/print_topic"}],"Ray Bradbury::The Halloween Tree": [
 {
  "file": "ray-bradbury-the-halloween-tree-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 1972,
  "source": "https://www.downtownbrown.com/pages/books/307693/ray-bradbury/the-halloween-tree?soldItem=true"
 },
 {
  "file": "ray-bradbury-the-halloween-tree-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1974,
  "source": "https://www.abebooks.com/servlet/SearchResults?an=Ray+Bradbury&tn=The+Halloween+Tree"
 }
],"Ray Bradbury::R Is for Rocket":[{"file": "ray-bradbury-r-is-for-rocket-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1962, "source": "https://www.liveauctioneers.com/item/209904456_bradbury-ray-1920-2012-r-is-for-rocket-garden-city-do-chicago-il"}, {"file": "ray-bradbury-r-is-for-rocket-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1965, "source": "https://www.betweenthecovers.com/pages/books/604556/ray-bradbury/r-is-for-rocket"}],"Ray Bradbury::Bloch and Bradbury":[{"file": "ray-bradbury-bloch-and-bradbury-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1969, "source": "https://auctions.ejsauction.com/auction-lot/1969-1st-edition-signed-robert-block-ray-bradb_9CF41ACBDA"}],"Ray Bradbury::S Is for Space":[{"file":"ray-bradbury-s-is-for-space-paperback.jpg","format":"paperback","label":"Mass Market","year":1970,"source":"https://pictures.abebooks.com/inventory/31693010081.jpg"},{"file":"ray-bradbury-s-is-for-space-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1966,"source":"https://www.perusethestacks.com/pictures/9353.jpg"}],"Ray Bradbury::Quicker Than the Eye":[{"file":"ray-bradbury-quicker-than-the-eye-paperback.jpg","format":"paperback","label":"Mass Market","year":1997,"source":"https://pictures.abebooks.com/isbn/9780380789597-us.jpg"},{"file":"ray-bradbury-quicker-than-the-eye-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1996,"source":"https://restaurantdelamente.com/5866-ray-bradbury-quicker-than-the-eye-firmado.html"}],"Ray Bradbury::Driving Blind":[{"file": "ray-bradbury-driving-blind-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1997, "source": "https://pictures.abebooks.com/isbn/9780380973811-us.jpg"}, {"file": "ray-bradbury-driving-blind-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1998, "source": "https://www.abebooks.com/9780380789603/Driving-Blind-Stories-Bradbury-Ray-0380789604/plp"}],"Ray Bradbury::Green Shadows, White Whale":[{"file":"ray-bradbury-green-shadows-white-whale-paperback.jpg","format":"paperback","label":"Mass Market","year":1993,"source":"https://pictures.abebooks.com/isbn/9780553561050-us.jpg"},{"file":"ray-bradbury-green-shadows-white-whale-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1992,"source":"https://pictures.abebooks.com/isbn/9780394578781-us.jpg"}],"Ray Bradbury::Graveyard for Lunatics":[{"file":"ray-bradbury-graveyard-for-lunatics-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1990,"source":"https://www.jwkbooks.com/pages/books/28618/ray-bradbury/a-graveyard-for-lunatics-another-tale-of-two-cities"},{"file":"ray-bradbury-graveyard-for-lunatics-paperback.jpg","format":"paperback","label":"Trade","year":1992,"source":"https://pictures.abebooks.com/isbn/9780553354775-us.jpg"}],"Ray Bradbury::Switch on the Night":[{"file":"ray-bradbury-switch-on-the-night-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1955,"source":"https://www.rareantiquarianbooks.com/pages/books/0104878/ray-bradbury/switch-on-the-night"}],"Ray Bradbury::The Toynbee Convector":[{"file": "ray-bradbury-the-toynbee-convector-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1988, "source": "https://bookshopapocalypse.com/products/the-toynbee-convector-by-ray-bradbury-first-edition-first-printing-1988"}, {"file": "ray-bradbury-the-toynbee-convector-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1989, "source": "https://www.allbookstores.com/The-Toynbee-Convector-Ray-Bradbury/9780553279573"}],"Ray Bradbury::Long After Midnight":[{"file": "ray-bradbury-long-after-midnight-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1976, "source": "https://www.jwkbooks.com/pages/books/25606/ray-bradbury/long-after-midnight"}, {"file": "ray-bradbury-long-after-midnight-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1978, "source": "https://digital.lib.buffalo.edu/items/show/29113"}],"Ray Bradbury::I Sing the Body Electric!":[{"file": "ray-bradbury-i-sing-the-body-electric-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1969, "source": "https://www.abebooks.com/signed-first-edition/Sing-Body-Electric-Stories-Bradbury-Ray/32340028585/bd"}, {"file": "ray-bradbury-i-sing-the-body-electric-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1971, "source": "https://postmarkedfromthestars.com/products/i-sing-the-body-electric-ray-bradbury-1971-bantam-books-paperback-gene-szafran-cover"}],"Ray Bradbury::Death Is a Lonely Business":[{"file": "ray-bradbury-death-is-a-lonely-business-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1985, "source": "https://www.lot-art.com/auction-lots/Signed-Ray-Bradbury-Death-is-a-lonely-business-inscribed-by-Bradbury-1985/89951943-signed_ray-03.11.24-catawiki"}, {"file": "ray-bradbury-death-is-a-lonely-business-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1987, "source": "https://raybradburyboard.com/eve/forums/a/tpc/f/3791083901/m/5491035372/xsl/print_topic"}],"Ray Bradbury::A Memory of Murder":[{"file": "ray-bradbury-a-memory-of-murder-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1984, "source": "https://www.etsy.com/listing/1796780150/a-memory-of-murder-collection-by-ray"}],"Ray Bradbury::The Autumn People":[{"file":"ray-bradbury-the-autumn-people-paperback.jpg","format":"paperback","label":"Mass Market","year":1965,"source":"https://www.abebooks.com/first-edition/Autumn-People-Ballantine-Books-Original-Ray/31336379482/bd"}]})) { bookCovers[k]=[...(bookCovers[k]||[]),...v]; }

for(const [k,v] of Object.entries({"Ray Bradbury::The Stories of Ray Bradbury":[{"file":"ray-bradbury-the-stories-of-ray-bradbury-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1980,"source":"https://www.downtownbrown.com/pages/books/364479/ray-bradbury/the-stories-of-ray-bradbury-one-of-60-presentation-copies"}],"Ray Bradbury::Classic Stories 1":[{"file":"ray-bradbury-classic-stories-1-paperback.jpg","format":"paperback","label":"Mass Market","year":1990,"source":"https://www.penguinrandomhouse.com/books/17047/bradbury-classic-stories-1-by-ray-bradbury/"}],"Ray Bradbury::Classic Stories 2":[{"file":"ray-bradbury-classic-stories-2-paperback.jpg","format":"paperback","label":"Mass Market","year":1990,"source":"https://en.wikipedia.org/wiki/Classic_Stories_2"}],"Ray Bradbury::From the Dust Returned":[{"file":"ray-bradbury-from-the-dust-returned-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2001,"source":"https://www.atlantavintagebooks.com/pages/books/66205/ray-bradbury/from-the-dust-returned"},{"file":"ray-bradbury-from-the-dust-returned-paperback.jpg","format":"paperback","label":"Mass Market","year":2002,"source":"https://www.labyrinthbooks.com/from-the-dust-returned/"}],"Ray Bradbury::Ahmed and the Oblivion Machines":[{"file":"ray-bradbury-ahmed-and-the-oblivion-machines-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1998,"source":"https://www.johnsonrarebooks.com/pages/books/80714/ray-bradbury/ahmed-and-the-oblivion-machines"}],"Ray Bradbury::One More for the Road": [
 {
  "file": "ray-bradbury-one-more-for-the-road-paperback.jpg",
  "format": "paperback",
  "label": "Paperback",
  "year": 2002,
  "source": "https://bookwire.bowker.com/book/USA/One-More-for-the-Road-9780061032035-Bradbury-Ray-7839888"
 },
 {
  "file": "ray-bradbury-one-more-for-the-road-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2002,
  "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780066211060"
 }
],"Ray Bradbury::Let's All Kill Constance":[{"file":"ray-bradbury-lets-all-kill-constance-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2003,"source":"https://www.publishersweekly.com/9780060515843"},{"file":"ray-bradbury-lets-all-kill-constance-paperback.jpg","format":"paperback","label":"Mass Market","year":2003,"source":"https://business.walmart.com/ip/Let-s-All-Kill-Constance-Paperback-9780060561789/2368284"}],"Ray Bradbury::The Cat's Pajamas":[{"file":"ray-bradbury-the-cats-pajamas-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2004,"source":"https://www.publishersweekly.com/978-0-06-058565-5"},{"file":"ray-bradbury-the-cats-pajamas-paperback.jpg","format":"paperback","label":"Trade","year":2005,"source":"https://business.walmart.com/ip/The-Cat-s-Pajamas-Paperback-9780060777333/25955068"}],"Ray Bradbury::Farewell Summer":[{"file":"ray-bradbury-farewell-summer-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2006,"source":"https://www.publishersweekly.com/9780061131547"},{"file":"ray-bradbury-farewell-summer-paperback.jpg","format":"paperback","label":"Mass Market","year":2007,"source":"https://www.publishersweekly.com/9780061131547"}],"Ray Bradbury::Now and Forever":[{"file":"ray-bradbury-now-and-forever-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2007,"source":"https://www.publishersweekly.com/9780061131561"}],"Ray Bradbury::Summer Morning, Summer Night":[{"file":"ray-bradbury-summer-morning-summer-night-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2008,"source":"https://ctlgs.org/c/books/edition/267834/summer-morning-summer-night/"}],"Ray Bradbury::We'll Always Have Paris": [
 {
  "file": "ray-bradbury-well-always-have-paris-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2009,
  "source": "https://books.google.com/books?id=vsofAQAAIAAJ"
 },
 {
  "file": "ray-bradbury-we-ll-always-have-paris-paperback.jpg",
  "format": "paperback",
  "label": "Trade",
  "year": 2010,
  "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780061670145"
 }
],"Ray Bradbury::A Pleasure to Burn":[{"file":"ray-bradbury-a-pleasure-to-burn-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2010,"source":"https://openlibrary.org/works/OL17376456W/A_Pleasure_To_Burn?edition=ia%3Aisbn_9781596062900"},{"file":"ray-bradbury-a-pleasure-to-burn-paperback.jpg","format":"paperback","label":"Trade","year":2011,"source":"https://www.allbookstores.com/Pleasure-Burn-Fahrenheit-451-Stories/9780062071026"}],"Ray Bradbury::Killer, Come Back to Me": [
 {
  "file": "ray-bradbury-killer-come-back-to-me-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2020,
  "source": "https://www.penguinrandomhouseretail.com/book/?isbn=9781789095395"
 },
 {
  "file": "ray-bradbury-killer-come-back-to-me-paperback.jpg",
  "format": "paperback",
  "label": "Trade",
  "year": 2021,
  "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9781789096651"
 }
],"Ray Bradbury::Ray Bradbury":[{"file":"ray-bradbury-ray-bradbury-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1975,"source":"https://en.wikipedia.org/wiki/Ray_Bradbury_(short_story_collection)"}],"Ray Bradbury::To Sing Strange Songs":[{"file":"ray-bradbury-to-sing-strange-songs-paperback.jpg","format":"paperback","label":"Paperback","year":1979,"source":"https://fantlab.ru/edition432276"}]})){bookCovers[k]=[...(bookCovers[k]||[]),...v];}

Object.assign(bookCovers,{"Ray Bradbury::The Small Assassin":[{"file":"ray-bradbury-the-small-assassin-paperback.jpg","format":"paperback","label":"Mass Market","year":1962,"source":"https://bradburymedia.blogspot.com/2020/05/lockdown-choices-small-assassin.html"}]});


// Ed McBain first-edition covers (AbeBooks seller and ISBN records, L.W. Currey, Wikipedia first-edition jacket).
Object.assign(bookCovers, {"Ed McBain::Cop Hater": [{"file": "ed-mcbain-cop-hater-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1956, "source": "https://www.abebooks.com/first-edition/Cop-Hater-McBain-Evan-Hunter-Perma/31895583416/bd"}], "Ed McBain::Killer's Wedge": [
 {
  "file": "ed-mcbain-killers-wedge-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 1959,
  "source": "https://lwcurrey.cdn.bibliopolis.com/pictures/140514.jpg?width=768&height=1000&fit=bounds&auto=webp&v=1682006204"
 },
 {
  "file": "ed-mcbain-killers-wedge-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1959,
  "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30183764088"
 }
], "Ed McBain::King's Ransom": [{"file": "ed-mcbain-kings-ransom-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1959, "source": "https://en.wikipedia.org/wiki/King%27s_Ransom_(novel)"}], "Ed McBain::Let's Hear It for the Deaf Man": [{"file": "ed-mcbain-lets-hear-it-for-the-deaf-man-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1973, "source": "https://pictures.abebooks.com/isbn/9780385016001-us.jpg"}], "Ed McBain::Blood Relatives": [{"file": "ed-mcbain-blood-relatives-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1975, "source": "https://pictures.abebooks.com/isbn/9780394485829-us.jpg"}], "Ed McBain::Long Time No See": [{"file": "ed-mcbain-long-time-no-see-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1977, "source": "https://pictures.abebooks.com/isbn/9780394402932-us.jpg"}], "Ed McBain::Goldilocks": [{"file": "ed-mcbain-goldilocks-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1977, "source": "https://www.abebooks.com/first-edition/Goldilocks-McBain-Arbor-House-New-York/32166395875/bd"}], "Ed McBain::Rumpelstiltskin": [{"file": "ed-mcbain-rumpelstiltskin-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1981, "source": "https://www.abebooks.com/9780670610594/Rumpelstiltskin-McBain-9780670610/plp"}], "Ed McBain::Beauty and the Beast": [{"file": "ed-mcbain-beauty-and-the-beast-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1983, "source": "https://www.abebooks.com/9780030621987/Beauty-Beast-Matthew-Hope-Book-0030621984/plp"}], "Ed McBain::The McBain Brief": [{"file": "ed-mcbain-the-mcbain-brief-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1982, "source": "https://www.abebooks.com/9780877955306/McBain-Brief-SIGNED-0877955301/plp"}, {"file": "ed-mcbain-the-mcbain-brief-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1984, "source": "https://pictures.abebooks.com/isbn/9780440053880-us.jpg"}], "Ed McBain::Ice": [{"file": "ed-mcbain-ice-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1983, "source": "https://www.abebooks.com/9780877954682/Ice-McBain-0877954682/plp?cm_sp=plped-_-2-_-image"}, {"file": "ed-mcbain-ice-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1984, "source": "https://pictures.abebooks.com/isbn/9780380671083-us.jpg"}], "Ed McBain::Far from the Sea": [{"file": "ed-mcbain-far-from-the-sea-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1983, "source": "https://www.abebooks.com/9780689113383/Far-Sea-Hunter-Evan-0689113382/plp"}], "Ed McBain::Lightning": [{"file": "ed-mcbain-lightning-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1984, "source": "https://www.abebooks.com/9780877955818/Lightning-87th-Precinct-Novel-McBain-0877955816/plp"}], "Ed McBain::Jack and the Beanstalk": [{"file": "ed-mcbain-jack-and-the-beanstalk-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1984, "source": "https://pictures.abebooks.com/isbn/9780030621970-us.jpg"}], "Ed McBain::Lizzie": [{"file": "ed-mcbain-lizzie-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1984, "source": "https://www.abebooks.com/9780877955702/Lizzie-Evan-Hunter-0877955700/plp"}, {"file": "ed-mcbain-lizzie-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1985, "source": "https://pictures.abebooks.com/isbn/9780440148166-us.jpg"}], "Ed McBain::Eight Black Horses": [{"file": "ed-mcbain-eight-black-horses-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1985, "source": "https://www.abebooks.com/9780877956815/Eight-Black-Horses-McBain-0877956812/plp"}], "Ed McBain::Snow White and Rose Red": [{"file": "ed-mcbain-snow-white-and-rose-red-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1985, "source": "https://www.abebooks.com/9780030026034/Snow-White-Rose-Red-Matthew-0030026032/plp"}, {"file": "ed-mcbain-snow-white-and-rose-red-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1986, "source": "https://pictures.abebooks.com/isbn/9780445405134-us.jpg"}], "Ed McBain::Cinderella": [{"file": "ed-mcbain-cinderella-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1986, "source": "https://www.abebooks.com/9780030049590/Cinderella-Matthew-Hope-McBain-0030049598/plp"}, {"file": "ed-mcbain-cinderella-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1987, "source": "https://pictures.abebooks.com/isbn/9780445406186-us.jpg"}], "Ed McBain::Another Part of the City": [{"file": "ed-mcbain-another-part-of-the-city-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1986, "source": "https://pictures.abebooks.com/isbn/9780892961535-us.jpg"}, {"file": "ed-mcbain-another-part-of-the-city-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1987, "source": "https://pictures.abebooks.com/isbn/9780445405844-us.jpg"}], "Ed McBain::Poison": [{"file": "ed-mcbain-poison-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1987, "source": "https://pictures.abebooks.com/isbn/9780877957874-us.jpg"}], "Ed McBain::Tricks": [{"file": "ed-mcbain-tricks-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1987, "source": "https://www.abebooks.com/9780877959274/Tricks-McBain-0877959277/plp"}], "Ed McBain::Puss in Boots": [{"file": "ed-mcbain-puss-in-boots-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1987, "source": "https://pictures.abebooks.com/isbn/9780805003710-us.jpg"}, {"file": "ed-mcbain-puss-in-boots-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1988, "source": "https://pictures.abebooks.com/isbn/9780445406216-us.jpg"}], "Ed McBain::The House That Jack Built": [{"file": "ed-mcbain-the-house-that-jack-built-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1988, "source": "https://pictures.abebooks.com/isbn/9780805007879-us.jpg"}], "Ed McBain::McBain's Ladies": [{"file": "ed-mcbain-mcbains-ladies-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1988, "source": "https://www.abebooks.com/9780892962846/McBains-Ladies-Hunter-Evan-0892962844/plp?cm_sp=plped-_-1-_-isbn"}], "Ed McBain::Lullaby": [{"file": "ed-mcbain-lullaby-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1989, "source": "https://pictures.abebooks.com/isbn/9780877959946-us.jpg"}], "Ed McBain::McBain's Ladies Too": [{"file": "ed-mcbain-mcbains-ladies-too-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1989, "source": "https://pictures.abebooks.com/isbn/9780892962853-us.jpg"}], "Ed McBain::Vespers": [{"file": "ed-mcbain-vespers-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1990, "source": "https://pictures.abebooks.com/isbn/9780877959878-us.jpg"}], "Ed McBain::Three Blind Mice": [{"file": "ed-mcbain-three-blind-mice-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1990, "source": "https://www.abebooks.com/9781559700801/THREE-BLIND-MICE-Novel-McBain-1559700807/plp"}, {"file": "ed-mcbain-three-blind-mice-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1991, "source": "https://pictures.abebooks.com/isbn/9780446400350-us.jpg"}], "Ed McBain::Widows": [{"file": "ed-mcbain-widows-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1991, "source": "https://www.abebooks.com/9780688102197/Widows-Novel-McBain-0688102190/plp"}, {"file": "ed-mcbain-widows-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1992, "source": "https://pictures.abebooks.com/isbn/9780380713837-us.jpg"}], "Ed McBain::Downtown": [{"file": "ed-mcbain-downtown-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1991, "source": "https://www.abebooks.com/9780688087364/Downtown-McBain-0688087361/plp"}, {"file": "ed-mcbain-downtown-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1993, "source": "https://pictures.abebooks.com/isbn/9780380707614-us.jpg"}], "Ed McBain::Kiss": [{"file": "ed-mcbain-kiss-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1992, "source": "https://www.abebooks.com/9780688102203/Kiss-Novel-87th-Precinct-McBain-0688102204/plp?cm_sp=plped-_-1-_-isbn"}, {"file": "ed-mcbain-kiss-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1992, "source": "https://pictures.abebooks.com/isbn/9780380713820-us.jpg"}], "Ed McBain::Mary, Mary": [{"file": "ed-mcbain-mary-mary-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1992, "source": "https://www.abebooks.com/signed-first-edition/Mary-McBain-Warner-Books-New-York/30899374019/bd"}, {"file": "ed-mcbain-mary-mary-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1994, "source": "https://pictures.abebooks.com/isbn/9780446600545-us.jpg"}], "Ed McBain::Mischief": [{"file": "ed-mcbain-mischief-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1993, "source": "https://www.abebooks.com/9780688102210/Mischief-Novel-87th-Precinct-McBain-0688102212/plp"}], "Ed McBain::And All Through the House": [{"file": "ed-mcbain-and-all-through-the-house-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1994, "source": "https://www.abebooks.com/9780446518451/House-McBain-044651845X/plp"}], "Ed McBain::There Was a Little Girl": [{"file": "ed-mcbain-there-was-a-little-girl-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1994, "source": "https://www.abebooks.com/9780446517393/Little-Girl-McBain-0446517399/plp"}], "Ed McBain::Romance": [{"file": "ed-mcbain-romance-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1995, "source": "https://www.abebooks.com/9780446518048/Romance-McBain-0446518042/plp"}, {"file": "ed-mcbain-romance-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1996, "source": "https://www.abebooks.co.uk/9780446602808/Romance-Novel-87th-Precinct-McBain-0446602809/plp?cm_sp=plped-_-2-_-image"}], "Ed McBain::Gladly the Cross-Eyed Bear": [{"file": "ed-mcbain-gladly-the-cross-eyed-bear-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1996, "source": "https://pictures.abebooks.com/isbn/9780446519892-us.jpg"}, {"file": "ed-mcbain-gladly-the-cross-eyed-bear-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1998, "source": "https://pictures.abebooks.com/isbn/9780446604949-us.jpg"}], "Ed McBain::Privileged Conversation": [{"file": "ed-mcbain-privileged-conversation-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1996, "source": "https://www.abebooks.com/9780446520287/Privileged-Conversation-Hunter-Evan-0446520284/plp"}, {"file": "ed-mcbain-privileged-conversation-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1997, "source": "https://www.abebooks.com/9780446603829/Privileged-Conversation-Evan-Hunter-0446603821/plp"}], "Ed McBain::Nocturne": [{"file": "ed-mcbain-nocturne-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1997, "source": "https://www.abebooks.com/signed-first-edition/Nocturne-SIGNED-McBain-Warner-Books-New/31457836046/bd"}, {"file": "ed-mcbain-nocturne-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1998, "source": "https://pictures.abebooks.com/isbn/9780446605380-us.jpg"}], "Ed McBain::The Last Best Hope": [
 {
  "file": "ed-mcbain-the-last-best-hope-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1999,
  "source": "https://pictures.abebooks.com/isbn/9780446606738-us.jpg"
 },
 {
  "file": "ed-mcbain-the-last-best-hope-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 1998,
  "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32150827873"
 }
], "Ed McBain::The Big Bad City": [{"file": "ed-mcbain-the-big-bad-city-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 1999, "source": "https://pictures.abebooks.com/isbn/9780684855127-us.jpg"}, {"file": "ed-mcbain-the-big-bad-city-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 1999, "source": "https://pictures.abebooks.com/isbn/9780671025694-us.jpg"}], "Ed McBain::The Last Dance": [
 {
  "file": "ed-mcbain-the-last-dance-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 2000,
  "source": "https://pictures.abebooks.com/isbn/9780671025700-us.jpg"
 },
 {
  "file": "ed-mcbain-the-last-dance-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 2000,
  "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=11492650860"
 }
], "Ed McBain::Driving Lessons": [{"file": "ed-mcbain-driving-lessons-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2000, "source": "https://pictures.abebooks.com/isbn/9780786708055-us.jpg"}], "Ed McBain::Money, Money, Money": [{"file": "ed-mcbain-money-money-money-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2001, "source": "https://www.abebooks.com/9780743202695/Money-McBain-0743202694/plp"}, {"file": "ed-mcbain-money-money-money-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2002, "source": "https://pictures.abebooks.com/isbn/9780743410328-us.jpg"}], "Ed McBain::Candyland": [{"file": "ed-mcbain-candyland-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2001, "source": "https://pictures.abebooks.com/isbn/9780743213165-us.jpg"}, {"file": "ed-mcbain-candyland-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2002, "source": "https://pictures.abebooks.com/isbn/9780743419048-us.jpg"}], "Ed McBain::Fat Ollie's Book": [{"file": "ed-mcbain-fat-ollies-book-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2002, "source": "https://pictures.abebooks.com/isbn/9780743202701-us.jpg"}, {"file": "ed-mcbain-fat-ollies-book-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2003, "source": "https://pictures.abebooks.com/isbn/9780743410335-us.jpg"}], "Ed McBain::The Moment She Was Gone": [{"file": "ed-mcbain-the-moment-she-was-gone-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2002, "source": "https://pictures.abebooks.com/isbn/9780743237482-us.jpg"}, {"file": "ed-mcbain-the-moment-she-was-gone-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2003, "source": "https://pictures.abebooks.com/isbn/9780743459488-us.jpg"}], "Ed McBain::The Frumious Bandersnatch": [{"file": "ed-mcbain-the-frumious-bandersnatch-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2004, "source": "https://pictures.abebooks.com/isbn/9780743250344-us.jpg"}, {"file": "ed-mcbain-the-frumious-bandersnatch-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2004, "source": "https://pictures.abebooks.com/isbn/9780743476515-us.jpg"}], "Ed McBain::Hark!": [{"file": "ed-mcbain-hark-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2004, "source": "https://pictures.abebooks.com/isbn/9780743250351-us.jpg"}, {"file": "ed-mcbain-hark-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2005, "source": "https://pictures.abebooks.com/isbn/9780743476522-us.jpg"}], "Ed McBain::Fiddlers": [{"file": "ed-mcbain-fiddlers-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2005, "source": "https://pictures.abebooks.com/isbn/9780151012169-us.jpg"}, {"file": "ed-mcbain-fiddlers-paperback.jpg", "format": "paperback", "label": "Trade", "year": 2006, "source": "https://pictures.abebooks.com/isbn/9780156032780-us.jpg"}], "Ed McBain::Alice in Jeopardy": [{"file": "ed-mcbain-alice-in-jeopardy-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2005, "source": "https://pictures.abebooks.com/isbn/9780743262507-us.jpg"}, {"file": "ed-mcbain-alice-in-jeopardy-paperback.jpg", "format": "paperback", "label": "Mass Market", "year": 2006, "source": "https://pictures.abebooks.com/isbn/9780743493581-us.jpg"}], "Ed McBain::Learning to Kill": [{"file": "ed-mcbain-learning-to-kill-hardcover.jpg", "format": "hardcover", "label": "Hardcover", "year": 2006, "source": "https://pictures.abebooks.com/isbn/9780151012220-us.jpg"}, {"file": "ed-mcbain-learning-to-kill-paperback.jpg", "format": "paperback", "label": "Trade", "year": 2007, "source": "https://pictures.abebooks.com/isbn/9780156031479-us.jpg"}]});

// Dean Koontz first-edition covers (traced to edition records).
Object.assign(bookCovers, {"Dean Koontz::Star Quest": [{"format": "paperback", "file": "dean-koontz-star-quest-paperback.jpg", "source": "https://cdn.thestorygraph.com/6p3hcb8zpnva4lwmc5t48tyq1thi", "year": 1968, "label": "Mass Market"}], "Dean Koontz::Fear That Man": [{"format": "paperback", "file": "dean-koontz-fear-that-man-paperback.jpg", "source": "https://collectingkoontz.com/wp-content/uploads/2018/03/Fear-That-Man-PBK.jpg", "year": 1969, "label": "Mass Market"}], "Dean Koontz::The Fall of the Dream Machine": [{"format": "paperback", "file": "dean-koontz-the-fall-of-the-dream-machine-paperback.jpg", "source": "https://www.picclickimg.com/osAAAOSwhkpmk4~E/Kenneth-Bulmer-Dean-R-Koontz-FALL-OF-THE.webp", "year": 1969, "label": "Mass Market"}], "Dean Koontz::Anti-Man": [{"format": "paperback", "file": "dean-koontz-anti-man-paperback.jpg", "source": "https://pictures.abebooks.com/inventory/md/md31967017757.jpg", "year": 1970, "label": "Mass Market"}], "Dean Koontz::Beastchild": [{"format": "paperback", "file": "dean-koontz-beastchild-paperback.jpg", "source": "https://sun9-5.userapi.com/impg/BfTwY2lpyPDxqekD3U6Z-s-WPBuwnXA_KN84FA/DzymeIhBYUQ.jpg?size=313x509&quality=96&sign=7e46fb65bbf3c33f8c1e6acae0fb367e&c_uniq_tag=seAmaMJmX080X55zmB73lQxDk9rGCUfOuHedEslHjwA&type=album", "year": 1970, "label": "Mass Market"}, {"format": "hardcover", "file": "dean-koontz-beastchild-hardcover.jpg", "source": "https://www.lawrenceperson.com/wp-content/uploads/2019/09/Beastchild-701x1024.jpeg", "year": 1993, "label": "Hardcover"}], "Dean Koontz::Dark of the Woods": [{"format": "paperback", "file": "dean-koontz-dark-of-the-woods-paperback.jpg", "source": "https://collectingkoontz.com/wp-content/uploads/2018/04/Dark-of-the-Woods-PBK.jpg", "year": 1970, "label": "Mass Market"}], "Dean Koontz::Hell's Gate": [{"format": "paperback", "file": "dean-koontz-hells-gate-paperback.jpg", "source": "https://www.picclickimg.com/mkMAAOSwwwNm3kH~/Hells-Gate-by-Dean-Koontz-1970-Vintage.webp", "year": 1970, "label": "Mass Market"}], "Dean Koontz::Soft Come the Dragons": [{"format": "paperback", "file": "dean-koontz-soft-come-the-dragons-paperback.jpg", "source": "https://postmarkedfromthestars.com/cdn/shop/files/F6ACA785-8B84-4521-B799-28CAEC33F372_600x.jpg?v=1727590367", "year": 1970, "label": "Mass Market"}], "Dean Koontz::The Dark Symphony": [{"format": "paperback", "file": "dean-koontz-the-dark-symphony-paperback.jpg", "source": "https://pictures.abebooks.com/inventory/md/md31415425796._FMavif_.jpg", "year": 1970, "label": "Mass Market"}], "Dean Koontz::Demon Child": [{"format": "paperback", "file": "dean-koontz-demon-child-paperback.jpg", "source": "https://collectingkoontz.com/wp-content/uploads/2018/07/Demon-Child-Dwyer-Lancer-1-PBK.jpg", "year": 1971, "label": "Mass Market"}], "Dean Koontz::Legacy of Terror": [{"file": "dean-koontz-legacy-of-terror-paperback.jpg", "format": "paperback", "source": "https://collectingkoontz.com/wp-content/uploads/2023/12/Legacy-of-Terror-by-Deanna-Dwyer.jpg", "year": 1971, "label": "Mass Market"}], "Dean Koontz::A Darkness in My Soul": [{"format": "paperback", "file": "dean-koontz-a-darkness-in-my-soul-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?249214", "year": 1972, "label": "Mass Market"}], "Dean Koontz::Chase": [{"format": "hardcover", "file": "dean-koontz-chase-hardcover.jpg", "source": "https://d3525k1ryd2155.cloudfront.net/h/372/365/1358365372.0.l.jpg", "year": 1972, "label": "Hardcover"}], "Dean Koontz::Starblood": [{"format": "paperback", "file": "dean-koontz-starblood-paperback.jpg", "source": "https://i.ebayimg.com/images/g/vZAAAOSwsJJiP2do/s-l1600.jpg", "year": 1972, "label": "Mass Market"}], "Dean Koontz::The Dark of Summer": [{"format": "paperback", "file": "dean-koontz-the-dark-of-summer-paperback.jpg", "source": "https://collectingkoontz.com/wp-content/uploads/2018/07/Dark-of-Summer-Dwyer-Lancer-PBK.jpg", "year": 1972, "label": "Mass Market"}], "Dean Koontz::The Flesh in the Furnace": [{"format": "paperback", "file": "dean-koontz-the-flesh-in-the-furnace-paperback.jpg", "source": "https://brooklynatticbooks.com/wp-content/uploads/2022/02/20220213_105624.jpg", "year": 1972, "label": "Mass Market"}], "Dean Koontz::Time Thieves": [{"format": "paperback", "file": "dean-koontz-time-thieves-paperback.jpg", "source": "https://pictures.abebooks.com/inventory/md/md30914134939.jpg", "year": 1972, "label": "Mass Market"}], "Dean Koontz::Warlock": [{"format": "paperback", "file": "dean-koontz-warlock-paperback.jpg", "source": "https://neutralgoodbooks.com/cdn/shop/products/Warlock-Koontz_1_2000x.jpg?v=1674608429", "year": 1972, "label": "Mass Market"}], "Dean Koontz::A Werewolf Among Us": [{"format": "paperback", "file": "dean-koontz-a-werewolf-among-us-paperback.jpg", "source": "https://i.ebayimg.com/images/g/GW4AAOSwH~1l~LWZ/s-l500.jpg", "year": 1973, "label": "Mass Market"}], "Dean Koontz::Dance with the Devil": [{"format": "paperback", "file": "dean-koontz-dance-with-the-devil-paperback.jpg", "source": "https://collectingkoontz.com/wp-content/uploads/2018/07/Dance-With-the-Devil-Dwyer-Lancer-PBK.jpg", "year": 1973, "label": "Mass Market"}], "Dean Koontz::Demon Seed": [{"format": "paperback", "file": "dean-koontz-demon-seed-paperback.jpg", "source": "https://m.media-amazon.com/images/I/91QT2o-vJ0L.jpg_BO30,255,255,255_UF750,750_SR1910,1000,0,C_QL100_.jpg", "year": 1973, "label": "Mass Market"}], "Dean Koontz::Hanging On": [
 {
  "format": "paperback",
  "file": "dean-koontz-hanging-on-paperback.jpg",
  "source": "https://www.biblio.com/booksearch/author/dean-r-koontz/title/hanging-on",
  "year": 1976,
  "label": "Mass Market"
 },
 {
  "file": "dean-koontz-hanging-on-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 1973,
  "source": "https://www.ebay.com/itm/235945207071"
 }
], "Dean Koontz::Shattered": [{"format": "hardcover", "file": "dean-koontz-shattered-hardcover.jpg", "source": "https://upload.wikimedia.org/wikipedia/en/c/cf/Shattered_cover_Dean_Koontz.jpg", "year": 1973, "label": "Hardcover"}], "Dean Koontz::The Haunted Earth": [{"format": "paperback", "file": "dean-koontz-the-haunted-earth-paperback.jpg", "source": "https://www.picclickimg.com/Od0AAOSwxplmrVmg/THE-HAUNTED-EARTH-Koontz-Dean-R-Lancer.webp", "year": 1973, "label": "Mass Market"}], "Dean Koontz::After the Last Race": [{"format": "hardcover", "file": "dean-koontz-after-the-last-race-hardcover.jpg", "source": "https://collectingkoontz.com/wp-content/uploads/2018/02/After-the-Last-Race-HC-Noah.jpg", "year": 1974, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-after-the-last-race-paperback.jpg", "source": "https://collectingkoontz.com/wp-content/uploads/2018/02/After-the-Last-Race-PBK.jpg", "year": 1975, "label": "Mass Market"}], "Dean Koontz::Strike Deep": [{"format": "hardcover", "file": "dean-koontz-strike-deep-hardcover.jpg", "source": "https://collectingkoontz.com/wp-content/uploads/2018/03/Strike-Deep-HC.jpg", "year": 1974, "label": "Hardcover"}], "Dean Koontz::Dragonfly": [{"format": "hardcover", "file": "dean-koontz-dragonfly-hardcover.jpg", "source": "https://lwcurrey.cdn.bibliopolis.com/pictures/163426.jpg?width=320&height=427&fit=bounds&auto=webp&v=1682013802", "year": 1975, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-dragonfly-paperback.jpg", "source": "https://murdermayhemandlongdogs.com/wp-content/uploads/2020/05/dragonfly-2i.jpg", "year": 1976, "label": "Mass Market"}], "Dean Koontz::Invasion": [{"format": "paperback", "file": "dean-koontz-invasion-paperback.jpg", "source": "https://i.ebayimg.com/images/g/1r4AAOSwf3dnOjs3/s-l1600.jpg", "year": 1975, "label": "Mass Market"}], "Dean Koontz::Nightmare Journey": [{"format": "hardcover", "file": "dean-koontz-nightmare-journey-hardcover.jpg", "source": "https://capitolhillbooks-dc.cdn.bibliopolis.com/pictures/12640.jpg?width=320&height=427&fit=bounds&auto=webp&v=1646752743", "year": 1975, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-nightmare-journey-paperback.jpg", "source": "https://m.media-amazon.com/images/I/512x8uZZYbL._SL500_.jpg", "year": 1975, "label": "Mass Market"}], "Dean Koontz::The Long Sleep": [{"format": "paperback", "file": "dean-koontz-the-long-sleep-paperback.jpg", "source": "https://bookscans.com/Publishers/pop/images-later/pop00325.jpg", "year": 1975, "label": "Mass Market"}], "Dean Koontz::Night Chills": [{"format": "hardcover", "file": "dean-koontz-night-chills-hardcover.jpg", "source": "https://lwcurrey.cdn.bibliopolis.com/pictures/141221.jpg?width=320&height=427&fit=bounds&auto=webp&v=1682006862", "year": 1976, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-night-chills-paperback.jpg", "source": "https://i.ebayimg.com/images/g/C-YAAOSwlFtmOH22/s-l1600.jpg", "year": 1977, "label": "Mass Market"}], "Dean Koontz::Prison of Ice": [{"format": "hardcover", "file": "dean-koontz-prison-of-ice-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/title.cgi?4011+1", "year": 1976, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-prison-of-ice-paperback.jpg", "source": "https://www.picclickimg.com/xe0AAOSwwN5mDCuO/Prison-of-Ice-by-David-Axton-aka.webp", "year": 1977, "label": "Mass Market"}], "Dean Koontz::The Vision": [{"format": "hardcover", "file": "dean-koontz-the-vision-hardcover.jpg", "source": "https://www.picclickimg.com/iGkAAOxy3HJTJqgZ/THE-VISION-1977-Dean-Koontz-Signed-First-Edition.webp", "year": 1977, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-vision-paperback.jpg", "source": "https://www.picclickimg.com/ip8AAOSwk6di~67L/Dean-Koontz-The-Vision-Bantam-Books.webp", "year": 1978, "label": "Mass Market"}], "Dean Koontz::The Key to Midnight": [{"format": "paperback", "file": "dean-koontz-the-key-to-midnight-paperback.jpg", "source": "https://www.isfdb.org/wiki/images/c/c6/THKTMDNGHT1979.jpg", "year": 1979, "label": "Mass Market"}, {"format": "hardcover", "file": "dean-koontz-the-key-to-midnight-hardcover.jpg", "source": "https://i.ebayimg.com/images/g/ce0AAOSw7E5g-b9b/s-l400.webp", "year": 1990, "label": "Hardcover"}], "Dean Koontz::The Funhouse": [{"format": "paperback", "file": "dean-koontz-the-funhouse-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1980, "label": "Mass Market"}], "Dean Koontz::Whispers": [{"format": "hardcover", "file": "dean-koontz-whispers-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1980, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-whispers-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1981, "label": "Mass Market"}], "Dean Koontz::The Eyes of Darkness": [{"format": "hardcover", "file": "dean-koontz-the-eyes-of-darkness-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1989, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-eyes-of-darkness-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1981, "label": "Mass Market"}], "Dean Koontz::The Mask": [{"format": "paperback", "file": "dean-koontz-the-mask-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1981, "label": "Mass Market"}], "Dean Koontz::The House of Thunder": [{"format": "hardcover", "file": "dean-koontz-the-house-of-thunder-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1988, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-house-of-thunder-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1982, "label": "Mass Market"}], "Dean Koontz::Phantoms": [{"format": "hardcover", "file": "dean-koontz-phantoms-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1983, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-phantoms-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1983, "label": "Mass Market"}], "Dean Koontz::Darkfall": [{"format": "hardcover", "file": "dean-koontz-darkfall-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1984, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-darkfall-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1984, "label": "Mass Market"}], "Dean Koontz::Twilight": [{"format": "hardcover", "file": "dean-koontz-twilight-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1987, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-twilight-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1984, "label": "Mass Market"}], "Dean Koontz::Twilight Eyes": [{"format": "hardcover", "file": "dean-koontz-twilight-eyes-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1985, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-twilight-eyes-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1987, "label": "Mass Market"}], "Dean Koontz::Strangers": [{"format": "hardcover", "file": "dean-koontz-strangers-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1986, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-strangers-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1986, "label": "Mass Market"}], "Dean Koontz::Shadowfires": [{"format": "hardcover", "file": "dean-koontz-shadowfires-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1987, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-shadowfires-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1987, "label": "Mass Market"}], "Dean Koontz::Watchers": [{"format": "hardcover", "file": "dean-koontz-watchers-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1987, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-watchers-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1988, "label": "Mass Market"}], "Dean Koontz::Lightning": [{"format": "hardcover", "file": "dean-koontz-lightning-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1988, "label": "Hardcover"}], "Dean Koontz::Oddkins": [{"format": "hardcover", "file": "dean-koontz-oddkins-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1988, "label": "Hardcover"}], "Dean Koontz::Midnight": [{"format": "hardcover", "file": "dean-koontz-midnight-hardcover.jpg", "source": "https://collectingkoontz.com", "year": 1989, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-midnight-paperback.jpg", "source": "https://collectingkoontz.com", "year": 1989, "label": "Mass Market"}], "Dean Koontz::The Bad Place": [{"format": "hardcover", "file": "dean-koontz-the-bad-place-hardcover.jpg", "source": "https://www.publishersweekly.com/9780399134982", "year": 1990, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-bad-place-paperback.jpg", "source": "https://www.publishersweekly.com/9780425124345", "year": 1990, "label": "Mass Market"}], "Dean Koontz::Cold Fire": [{"format": "hardcover", "file": "dean-koontz-cold-fire-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/title.cgi?4010", "year": 1991, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-cold-fire-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/title.cgi?4010", "year": 1991, "label": "Mass Market"}], "Dean Koontz::Hideaway": [{"format": "hardcover", "file": "dean-koontz-hideaway-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1782", "year": 1992, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-hideaway-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1782", "year": 1992, "label": "Mass Market"}], "Dean Koontz::Dragon Tears": [{"format": "hardcover", "file": "dean-koontz-dragon-tears-hardcover.jpg", "source": "https://locusmag.com/index/t443.htm", "year": 1993, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-dragon-tears-paperback.jpg", "source": "https://locusmag.com/index/b273.htm", "year": 1993, "label": "Mass Market"}], "Dean Koontz::Mr. Murder": [{"format": "hardcover", "file": "dean-koontz-mr-murder-hardcover.jpg", "source": "https://WWW.PUBLISHERSWEEKLY.COM/9780399138744", "year": 1993, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-mr-murder-paperback.jpg", "source": "https://silo.pub/mr-murder.html", "year": 1994, "label": "Mass Market"}], "Dean Koontz::Dark Rivers of the Heart": [{"format": "hardcover", "file": "dean-koontz-dark-rivers-of-the-heart-hardcover.jpg", "source": "https://www.publishersweekly.com/pw/authorpage/dean-r.-koontz.html", "year": 1994, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-dark-rivers-of-the-heart-paperback.jpg", "source": "https://www.google.ca/books/edition/_/77O_7NXz2ScC?hl=en&sa=X&ved=2ahUKEwjAtYWnttGYAxXSD1kFHRB0H7UQre8FegQIEhAQ", "year": 1995, "label": "Mass Market"}], "Dean Koontz::Winter Moon": [{"format": "paperback", "file": "dean-koontz-winter-moon-paperback.jpg", "source": "https://www.publishersweekly.com/9780345386106", "year": 1994, "label": "Mass Market"}], "Dean Koontz::Icebound": [{"format": "paperback", "file": "dean-koontz-icebound-paperback.jpg", "source": "https://www.publishersweekly.com/9780345384355", "year": 1995, "label": "Mass Market"}], "Dean Koontz::Intensity": [{"format": "hardcover", "file": "dean-koontz-intensity-hardcover.jpg", "source": "https://www.Publishersweekly.Com/9780679425250", "year": 1996, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-intensity-paperback.jpg", "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32305418511", "year": 1996, "label": "Mass Market"}], "Dean Koontz::Strange Highways": [{"format": "hardcover", "file": "dean-koontz-strange-highways-hardcover.jpg", "source": "https://www.publishersweekly.com/9780446519748", "year": 1995, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-strange-highways-paperback.jpg", "source": "https://www.publishersweekly.com/9780446519748", "year": 1996, "label": "Mass Market"}], "Dean Koontz::Ticktock": [{"format": "paperback", "file": "dean-koontz-ticktock-paperback.jpg", "source": "https://en.wikipedia.org/wiki/Ticktock_(novel)", "year": 1997, "label": "Mass Market"}], "Dean Koontz::Sole Survivor": [{"format": "hardcover", "file": "dean-koontz-sole-survivor-hardcover.jpg", "source": "https://www.publishersweekly.com/9780679425267", "year": 1997, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-sole-survivor-paperback.jpg", "source": "https://www.biblio.com/9780345384379", "year": 1997, "label": "Mass Market"}], "Dean Koontz::Fear Nothing": [{"format": "hardcover", "file": "dean-koontz-fear-nothing-hardcover.jpg", "source": "https://www.publishersweekly.com/9780553106640", "year": 1998, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-fear-nothing-paperback.jpg", "source": "https://locusmag.com/index/b273.htm", "year": 1998, "label": "Mass Market"}], "Dean Koontz::Seize the Night": [{"format": "hardcover", "file": "dean-koontz-seize-the-night-hardcover.jpg", "source": "https://www.kirkusreviews.com/book-reviews/dean-koontz/seize-the-night/", "year": 1998, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-seize-the-night-paperback.jpg", "source": "https://www.Publishersweekly.com/9780553106657", "year": 1999, "label": "Mass Market"}], "Dean Koontz::False Memory": [{"format": "hardcover", "file": "dean-koontz-false-memory-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 1999, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-false-memory-paperback.jpg", "source": "https://www.biblio.com/9780553580228", "year": 2000, "label": "Mass Market"}], "Dean Koontz::From the Corner of His Eye": [{"format": "hardcover", "file": "dean-koontz-from-the-corner-of-his-eye-hardcover.jpg", "source": "https://newmexicoliteracyproject.org/first-edition/from-the-corner-of-his-eye", "year": 2000, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-from-the-corner-of-his-eye-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2001, "label": "Mass Market"}], "Dean Koontz::One Door Away from Heaven": [{"format": "hardcover", "file": "dean-koontz-one-door-away-from-heaven-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2001, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-one-door-away-from-heaven-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2002, "label": "Mass Market"}], "Dean Koontz::By the Light of the Moon": [{"format": "hardcover", "file": "dean-koontz-by-the-light-of-the-moon-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2002, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-by-the-light-of-the-moon-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2003, "label": "Mass Market"}], "Dean Koontz::Odd Thomas": [{"format": "hardcover", "file": "dean-koontz-odd-thomas-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2003, "label": "Hardcover"}], "Dean Koontz::The Face": [{"format": "hardcover", "file": "dean-koontz-the-face-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2003, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-face-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2004, "label": "Mass Market"}], "Dean Koontz::Life Expectancy": [{"format": "hardcover", "file": "dean-koontz-life-expectancy-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2004, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-life-expectancy-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2005, "label": "Mass Market"}], "Dean Koontz::The Taking": [{"format": "hardcover", "file": "dean-koontz-the-taking-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2004, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-taking-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2005, "label": "Mass Market"}], "Dean Koontz::City of Night": [{"format": "paperback", "file": "dean-koontz-city-of-night-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2005, "label": "Mass Market"}], "Dean Koontz::Forever Odd": [{"format": "hardcover", "file": "dean-koontz-forever-odd-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2005, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-forever-odd-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2006, "label": "Mass Market"}], "Dean Koontz::Prodigal Son": [{"format": "paperback", "file": "dean-koontz-prodigal-son-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2005, "label": "Mass Market"}], "Dean Koontz::Velocity": [{"format": "hardcover", "file": "dean-koontz-velocity-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2005, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-velocity-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2006, "label": "Mass Market"}], "Dean Koontz::Brother Odd": [{"format": "hardcover", "file": "dean-koontz-brother-odd-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2006, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-brother-odd-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2007, "label": "Mass Market"}], "Dean Koontz::The Husband": [{"format": "hardcover", "file": "dean-koontz-the-husband-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2006, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-husband-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2007, "label": "Mass Market"}], "Dean Koontz::The Darkest Evening of the Year": [{"format": "hardcover", "file": "dean-koontz-the-darkest-evening-of-the-year-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2007, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-darkest-evening-of-the-year-paperback.jpg", "source": "https://www.publishersweekly.com/9780553804829", "year": 2008, "label": "Mass Market"}], "Dean Koontz::The Good Guy": [{"format": "hardcover", "file": "dean-koontz-the-good-guy-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2007, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-good-guy-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2008, "label": "Mass Market"}], "Dean Koontz::Odd Hours": [{"format": "hardcover", "file": "dean-koontz-odd-hours-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2008, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-odd-hours-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2009, "label": "Mass Market"}], "Dean Koontz::Your Heart Belongs to Me": [{"format": "hardcover", "file": "dean-koontz-your-heart-belongs-to-me-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2008, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-your-heart-belongs-to-me-paperback.jpg", "source": "https://www.biblio.com/9780553591712", "year": 2009, "label": "Mass Market"}], "Dean Koontz::Breathless": [{"format": "hardcover", "file": "dean-koontz-breathless-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2009, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-breathless-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2010, "label": "Mass Market"}], "Dean Koontz::Dead and Alive": [{"format": "paperback", "file": "dean-koontz-dead-and-alive-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2009, "label": "Mass Market"}], "Dean Koontz::Relentless": [{"format": "hardcover", "file": "dean-koontz-relentless-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2009, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-relentless-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2010, "label": "Mass Market"}], "Dean Koontz::Lost Souls": [{"format": "hardcover", "file": "dean-koontz-lost-souls-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2010, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-lost-souls-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2011, "label": "Mass Market"}], "Dean Koontz::What the Night Knows": [{"format": "hardcover", "file": "dean-koontz-what-the-night-knows-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2010, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-what-the-night-knows-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2011, "label": "Mass Market"}], "Dean Koontz::77 Shadow Street": [{"format": "hardcover", "file": "dean-koontz-77-shadow-street-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2011, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-77-shadow-street-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2012, "label": "Mass Market"}], "Dean Koontz::The Dead Town": [{"format": "paperback", "file": "dean-koontz-the-dead-town-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2011, "label": "Mass Market"}], "Dean Koontz::Odd Apocalypse": [{"format": "hardcover", "file": "dean-koontz-odd-apocalypse-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2012, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-odd-apocalypse-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2013, "label": "Mass Market"}], "Dean Koontz::Deeply Odd": [{"format": "hardcover", "file": "dean-koontz-deeply-odd-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2013, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-deeply-odd-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2014, "label": "Mass Market"}], "Dean Koontz::Innocence": [{"format": "hardcover", "file": "dean-koontz-innocence-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2013, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-innocence-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2014, "label": "Mass Market"}], "Dean Koontz::The City": [{"format": "hardcover", "file": "dean-koontz-the-city-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2014, "label": "Hardcover"}], "Dean Koontz::Ashley Bell": [{"format": "hardcover", "file": "dean-koontz-ashley-bell-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2015, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-ashley-bell-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2016, "label": "Mass Market"}], "Dean Koontz::Saint Odd": [{"format": "hardcover", "file": "dean-koontz-saint-odd-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2015, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-saint-odd-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2015, "label": "Mass Market"}], "Dean Koontz::The Silent Corner": [{"format": "hardcover", "file": "dean-koontz-the-silent-corner-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2017, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-silent-corner-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2017, "label": "Mass Market"}], "Dean Koontz::The Whispering Room": [{"format": "hardcover", "file": "dean-koontz-the-whispering-room-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2017, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-whispering-room-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2018, "label": "Mass Market"}], "Dean Koontz::The Crooked Staircase": [{"format": "hardcover", "file": "dean-koontz-the-crooked-staircase-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2018, "label": "Hardcover"}], "Dean Koontz::The Forbidden Door": [{"format": "hardcover", "file": "dean-koontz-the-forbidden-door-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2018, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-forbidden-door-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2019, "label": "Mass Market"}], "Dean Koontz::The Night Window": [{"format": "hardcover", "file": "dean-koontz-the-night-window-hardcover.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2019, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-night-window-paperback.jpg", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+40551", "year": 2020, "label": "Mass Market"}], "Dean Koontz::Devoted": [{"format": "hardcover", "file": "dean-koontz-devoted-hardcover.jpg", "source": "https://newmexicoliteracyproject.org/first-edition/devoted", "year": 2020, "label": "Hardcover"}], "Dean Koontz::Elsewhere": [{"format": "hardcover", "file": "dean-koontz-elsewhere-hardcover.jpg", "source": "https://locusmag.com/2020/10/new-books-6-october-2020/", "year": 2020, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-elsewhere-paperback.jpg", "source": "https://openlibrary.org/search.json?title=Elsewhere&author=Dean+Koontz", "year": 2021, "label": "Trade"}], "Dean Koontz::The Other Emily": [{"format": "hardcover", "file": "dean-koontz-the-other-emily-hardcover.jpg", "source": "https://catalogue.sefton.gov.uk/Record/234988", "year": 2021, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-other-emily-paperback.jpg", "source": "https://openlibrary.org/search.json?title=The+Other+Emily&author=Dean+Koontz", "year": 2021, "label": "Trade"}], "Dean Koontz::Quicksilver": [{"format": "hardcover", "file": "dean-koontz-quicksilver-hardcover.jpg", "source": "https://catalogue.sefton.gov.uk/Record/239908", "year": 2022, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-quicksilver-paperback.jpg", "source": "https://openlibrary.org/search.json?title=Quicksilver&author=Dean+Koontz", "year": 2022, "label": "Trade"}], "Dean Koontz::The Big Dark Sky": [{"format": "hardcover", "file": "dean-koontz-the-big-dark-sky-hardcover.jpg", "source": "https://catalogue.sefton.gov.uk/Record/244014", "year": 2022, "label": "Hardcover"}], "Dean Koontz::After Death": [{"format": "hardcover", "file": "dean-koontz-after-death-hardcover.jpg", "source": "https://catalogue.sefton.gov.uk/Record/250377", "year": 2023, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-after-death-paperback.jpg", "source": "https://catalogue.sefton.gov.uk/Record/250377", "year": 2023, "label": "Trade"}], "Dean Koontz::The House at the End of the World": [{"format": "hardcover", "file": "dean-koontz-the-house-at-the-end-of-the-world-hardcover.jpg", "source": "https://catalogue.sefton.gov.uk/Record/247126", "year": 2023, "label": "Hardcover"}, {"format": "paperback", "file": "dean-koontz-the-house-at-the-end-of-the-world-paperback.jpg", "source": "https://libraries.westsussex.gov.uk//GroupedWork/ad4bab71-2837-609f-ec7b-5ffab58028a8-eng/Home?searchId=5494015", "year": 2023, "label": "Trade"}], "Dean Koontz::The Bad Weather Friend": [{"format": "hardcover", "file": "dean-koontz-the-bad-weather-friend-hardcover.jpg", "source": "https://catalogue.sefton.gov.uk/Record/254384", "year": 2024, "label": "Hardcover"}], "Dean Koontz::The Forest of Lost Souls": [{"format": "hardcover", "file": "dean-koontz-the-forest-of-lost-souls-hardcover.jpg", "source": "https://www.deankoontz.com/books/all-books/", "year": 2024, "label": "Hardcover"}], "Dean Koontz::Going Home in the Dark": [{"format": "hardcover", "file": "dean-koontz-going-home-in-the-dark-hardcover.jpg", "source": "https://locusmag.com/2025/05/new-books-may-20-2025/", "year": 2025, "label": "Hardcover"}]});

// Robert Ludlum first-edition covers (traced to edition records).
Object.assign(bookCovers, {"Robert Ludlum::The Scarlatti Inheritance": [{"format": "hardcover", "file": "robert-ludlum-the-scarlatti-inheritance-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Scarlatti_Inheritance", "year": 1971, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-scarlatti-inheritance-paperback.jpg", "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32113289531", "year": 1972, "label": "Mass Market"}], "Robert Ludlum::The Osterman Weekend": [{"format": "hardcover", "file": "robert-ludlum-the-osterman-weekend-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Osterman_Weekend", "year": 1972, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-osterman-weekend-paperback.jpg", "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31283070847", "year": 1973, "label": "Mass Market"}], "Robert Ludlum::The Matlock Paper": [{"format": "hardcover", "file": "robert-ludlum-the-matlock-paper-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Matlock_Paper", "year": 1973, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-matlock-paper-paperback.jpg", "source": "https://www.biblio.com/book/matlock-paper-ludlum-robert/d/1428978920", "year": 1974, "label": "Mass Market"}], "Robert Ludlum::Trevayne": [{"format": "hardcover", "file": "robert-ludlum-trevayne-hardcover.jpg", "source": "https://www.abebooks.com/signed-first-edition/Trevayne-Ryder-Jonathan-pseudonym-Ludlum-Robert/30069622638/bd", "year": 1973, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-trevayne-paperback.jpg", "source": "https://www.abebooks.com/Trevayne-Ludlum-Robert-Bantam/31729701679/bd", "year": 1989, "label": "Mass Market"}], "Robert Ludlum::The Cry of the Halidon": [{"format": "hardcover", "file": "robert-ludlum-the-cry-of-the-halidon-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Cry_of_the_Halidon", "year": 1974, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-cry-of-the-halidon-paperback.jpg", "source": "https://pakistancreates.com/store/page/5/", "year": 1975, "label": "Mass Market"}], "Robert Ludlum::The Rhinemann Exchange": [{"format": "hardcover", "file": "robert-ludlum-the-rhinemann-exchange-hardcover.jpg", "source": "https://www.eveningstarbooks.net/pages/books/000015252/robert-ludlum/the-rhinemann-exchange", "year": 1974, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-rhinemann-exchange-paperback.jpg", "source": "https://www.ecrater.com/p/37809604/the-rhinemann-exchange-by-robert", "year": 1975, "label": "Mass Market"}], "Robert Ludlum::The Road to Gandolfo": [{"format": "hardcover", "file": "robert-ludlum-the-road-to-gandolfo-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Road_to_Gandolfo", "year": 1975, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-road-to-gandolfo-paperback.jpg", "source": "https://bookbot.it/g/259457", "year": 1982, "label": "Mass Market"}], "Robert Ludlum::The Gemini Contenders": [{"format": "hardcover", "file": "robert-ludlum-the-gemini-contenders-hardcover.jpg", "source": "https://www.chamblinbookmine.com/pages/books/71570/robert-ludlum/the-gemini-contenders", "year": 1976, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-gemini-contenders-paperback.jpg", "source": "https://www.abebooks.com/first-edition/Gemini-Contenders-Ludlum-Robert-New-York/31408420630/bd", "year": 1977, "label": "Mass Market"}], "Robert Ludlum::The Chancellor Manuscript": [{"format": "hardcover", "file": "robert-ludlum-the-chancellor-manuscript-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Chancellor_Manuscript", "year": 1977, "label": "Hardcover"}], "Robert Ludlum::The Holcroft Covenant": [
 {
  "format": "hardcover",
  "file": "robert-ludlum-the-holcroft-covenant-hardcover.jpg",
  "source": "https://rarebooks.sector-intel.com/listing.html?id=4347359",
  "year": 1978,
  "label": "Hardcover"
 },
 {
  "file": "robert-ludlum-the-holcroft-covenant-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1980,
  "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780553144918"
 }
], "Robert Ludlum::The Matarese Circle": [{"format": "hardcover", "file": "robert-ludlum-the-matarese-circle-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Matarese_Circle", "year": 1979, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-matarese-circle-paperback.jpg", "source": "https://openlibrary.org/books/OL24213583M/The_Matarese_circle", "year": 1980, "label": "Mass Market"}], "Robert Ludlum::The Bourne Identity": [{"format": "hardcover", "file": "robert-ludlum-the-bourne-identity-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Bourne_Identity_(novel)", "year": 1980, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-bourne-identity-paperback.jpg", "source": "https://openlibrary.org/books/OL25182792M/The_Bourne_Identity", "year": 1981, "label": "Mass Market"}], "Robert Ludlum::The Parsifal Mosaic": [{"format": "hardcover", "file": "robert-ludlum-the-parsifal-mosaic-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Parsifal_Mosaic", "year": 1982, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-parsifal-mosaic-paperback.jpg", "source": "https://openlibrary.org/isbn/0553230212", "year": 1983, "label": "Mass Market"}], "Robert Ludlum::The Aquitaine Progression": [{"format": "hardcover", "file": "robert-ludlum-the-aquitaine-progression-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Aquitaine_Progression", "year": 1984, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-aquitaine-progression-paperback.jpg", "source": "https://openlibrary.org/isbn/0553249002", "year": 1985, "label": "Mass Market"}], "Robert Ludlum::The Bourne Supremacy": [{"format": "hardcover", "file": "robert-ludlum-the-bourne-supremacy-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Bourne_Supremacy", "year": 1986, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-bourne-supremacy-paperback.jpg", "source": "https://www.biblio.com/9780553263220", "year": 1987, "label": "Mass Market"}], "Robert Ludlum::The Icarus Agenda": [{"format": "hardcover", "file": "robert-ludlum-the-icarus-agenda-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Icarus_Agenda", "year": 1988, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-icarus-agenda-paperback.jpg", "source": "https://openlibrary.org/isbn/0553278002", "year": 1989, "label": "Mass Market"}], "Robert Ludlum::The Bourne Ultimatum": [{"format": "hardcover", "file": "robert-ludlum-the-bourne-ultimatum-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Bourne_Ultimatum", "year": 1990, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-bourne-ultimatum-paperback.jpg", "source": "https://openlibrary.org/isbn/0553287737", "year": 1991, "label": "Mass Market"}], "Robert Ludlum::The Road to Omaha": [{"format": "hardcover", "file": "robert-ludlum-the-road-to-omaha-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/The_Road_to_Omaha", "year": 1992, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-road-to-omaha-paperback.jpg", "source": "https://openlibrary.org/isbn/0553560441", "year": 1993, "label": "Mass Market"}], "Robert Ludlum::The Scorpio Illusion": [{"format": "hardcover", "file": "robert-ludlum-the-scorpio-illusion-hardcover.jpg", "source": "https://openlibrary.org/isbn/0553094416", "year": 1993, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-scorpio-illusion-paperback.jpg", "source": "https://openlibrary.org/isbn/0553566032", "year": 1994, "label": "Mass Market"}], "Robert Ludlum::The Apocalypse Watch": [{"format": "hardcover", "file": "robert-ludlum-the-apocalypse-watch-hardcover.jpg", "source": "https://openlibrary.org/isbn/0553099930", "year": 1995, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-apocalypse-watch-paperback.jpg", "source": "https://openlibrary.org/isbn/0553569570", "year": 1996, "label": "Mass Market"}], "Robert Ludlum::The Matarese Countdown": [{"format": "hardcover", "file": "robert-ludlum-the-matarese-countdown-hardcover.jpg", "source": "https://openlibrary.org/isbn/0553106678", "year": 1997, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-matarese-countdown-paperback.jpg", "source": "https://openlibrary.org/isbn/0553579835", "year": 1998, "label": "Mass Market"}], "Robert Ludlum::The Prometheus Deception": [{"format": "hardcover", "file": "robert-ludlum-the-prometheus-deception-hardcover.jpg", "source": "https://openlibrary.org/isbn/031225346X", "year": 2000, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-prometheus-deception-paperback.jpg", "source": "https://openlibrary.org/isbn/0312978367", "year": 2001, "label": "Mass Market"}], "Robert Ludlum::The Sigma Protocol": [{"format": "hardcover", "file": "robert-ludlum-the-sigma-protocol-hardcover.jpg", "source": "https://openlibrary.org/isbn/0312276885", "year": 2001, "label": "Hardcover"}, {"format": "paperback", "file": "robert-ludlum-the-sigma-protocol-paperback.jpg", "source": "https://www.fehmerlingbooks.com/products/the-sigma-protocol-by-robert-ludlum", "year": 2002, "label": "Mass Market"}]});

// Charles Eric Maine — visually checked first-edition covers.
Object.assign(bookCovers,{"Charles Eric Maine::Spaceways":[{"file":"charles-eric-maine-spaceways-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1953,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-Spaceways.jpg","detail":"Spaceways · Hodder & Stoughton, 1953 · UK"},{"file":"charles-eric-maine-spaceways-paperback.jpg","format":"paperback","label":"Mass Market","year":1954,"source":"https://bearalley.blogspot.com/2016/08/charles-eric-maine-cover-gallery.html","detail":"Spaceways · Pan Books, 1954 · UK"}],"Charles Eric Maine::Crisis 2000":[{"file":"charles-eric-maine-crisis-2000-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1955,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-Crisis.jpg","detail":"Crisis 2000 · Hodder & Stoughton, 1955 · UK"},{"file":"charles-eric-maine-crisis-2000-paperback.jpg","format":"paperback","label":"Mass Market","year":1958,"source":"https://bearalley.blogspot.com/2016/08/charles-eric-maine-cover-gallery.html","detail":"Crisis 2000 · Corgi, 1958 · UK"}],"Charles Eric Maine::Timeliner":[{"file":"charles-eric-maine-timeliner-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1955,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-Timeliner.jpg","detail":"Timeliner · Hodder & Stoughton, 1955 · UK"},{"file":"charles-eric-maine-timeliner-paperback.jpg","format":"paperback","label":"Mass Market","year":1956,"source":"https://worldswithoutend.com/novel.asp?ID=31783","detail":"Timeliner · Bantam Books, 1956 · US"}],"Charles Eric Maine::Escapement":[{"file":"charles-eric-maine-escapement-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1956,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-Escapement.jpg","detail":"Escapement · Hodder & Stoughton, 1956 · UK"}],"Charles Eric Maine::High Vacuum": [
 {
  "file": "charles-eric-maine-high-vacuum-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 1957,
  "source": "https://sf-encyclopedia.com/gallery.php?id=Maine-Vacuum.jpg",
  "detail": "High Vacuum · Hodder & Stoughton, 1957 · UK"
 },
 {
  "file": "charles-eric-maine-high-vacuum-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1957,
  "source": "https://www.abebooks.com/servlet/SearchResults?an=Charles+Eric+Maine&tn=High+Vacuum"
 }
],"Charles Eric Maine::The Isotope Man":[{"file":"charles-eric-maine-the-isotope-man-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1957,"source":"https://sf-encyclopedia.com/gallery.php?id=MaineCE-IsotopeMan.jpg","detail":"The Isotope Man · Hodder & Stoughton, 1957 · UK"},{"file":"charles-eric-maine-the-isotope-man-paperback.jpg","format":"paperback","label":"Mass Market","year":1959,"source":"https://bearalley.blogspot.com/2016/08/charles-eric-maine-cover-gallery.html","detail":"The Isotope Man · Corgi, 1959 · UK"}],"Charles Eric Maine::The Tide Went Out":[{"file":"charles-eric-maine-the-tide-went-out-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1958,"source":"https://sf-encyclopedia.com/gallery.php?id=139759_1.jpg","detail":"The Tide Went Out · Hodder & Stoughton, 1958 · UK"},{"file":"charles-eric-maine-the-tide-went-out-paperback.jpg","format":"paperback","label":"Mass Market","year":1959,"source":"https://www.parigibooks.com/pages/books/31526/charles-eric-maine-david-mcilwain/the-tide-went-out","detail":"The Tide Went Out · Ballantine Books, 1959 · US"}],"Charles Eric Maine::World Without Men":[{"file":"charles-eric-maine-world-without-men-paperback.jpg","format":"paperback","label":"Mass Market","year":1958,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-WorldWithoutMen.jpg","detail":"World Without Men · Ace Books, 1958 · US"}],"Charles Eric Maine::Count-Down":[{"file":"charles-eric-maine-count-down-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1960,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-Countdown.jpg","detail":"Count-Down · Hodder & Stoughton, 1960 · UK"},{"file":"charles-eric-maine-count-down-paperback.jpg","format":"paperback","label":"Mass Market","year":1959,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-FirePast.jpg","detail":"Fire Past the Future · Ballantine Books, 1959 · US"}],"Charles Eric Maine::Subterfuge":[{"file":"charles-eric-maine-subterfuge-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1959,"source":"https://sf-encyclopedia.com/gallery.php?id=146273.jpg","detail":"Subterfuge · Hodder & Stoughton, 1959 · UK"},{"file":"charles-eric-maine-subterfuge-paperback.jpg","format":"paperback","label":"Mass Market","year":1962,"source":"https://bearalley.blogspot.com/2016/08/charles-eric-maine-cover-gallery.html","detail":"Subterfuge · Hodder & Stoughton, 1962 · UK"}],"Charles Eric Maine::Calculated Risk":[{"file":"charles-eric-maine-calculated-risk-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1960,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-Calculated.jpg","detail":"Calculated Risk · Hodder & Stoughton, 1960 · UK"},{"file":"charles-eric-maine-calculated-risk-paperback.jpg","format":"paperback","label":"Mass Market","year":1962,"source":"https://bearalley.blogspot.com/2016/08/charles-eric-maine-cover-gallery.html","detail":"Calculated Risk · Corgi, 1962 · UK"}],"Charles Eric Maine::He Owned the World": [
 {
  "file": "charles-eric-maine-he-owned-the-world-hardcover.jpg",
  "format": "hardcover",
  "label": "Hardcover",
  "year": 1960,
  "source": "https://sf-encyclopedia.com/gallery.php?id=141306.jpg",
  "detail": "He Owned the World · Avalon Books, 1960 · US"
 },
 {
  "file": "charles-eric-maine-he-owned-the-world-paperback.jpg",
  "format": "paperback",
  "label": "Mass Market",
  "year": 1961,
  "source": "https://www.abebooks.com/servlet/SearchResults?an=Charles+Eric+Maine&tn=He+Owned+the+World"
 }
],"Charles Eric Maine::The Mind of Mr Soames":[{"file":"charles-eric-maine-the-mind-of-mr-soames-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1961,"source":"https://sf-encyclopedia.com/gallery.php?id=MaineCE-MindSoames.jpg","detail":"The Mind of Mr Soames · Hodder & Stoughton, 1961 · UK"},{"file":"charles-eric-maine-the-mind-of-mr-soames-paperback.jpg","format":"paperback","label":"Mass Market","year":1964,"source":"https://bearalley.blogspot.com/2016/08/charles-eric-maine-cover-gallery.html","detail":"The Mind of Mr Soames · Panther Books, 1964 · UK"}],"Charles Eric Maine::The Darkest of Nights":[{"file":"charles-eric-maine-the-darkest-of-nights-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1962,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-Darkest.jpg","detail":"The Darkest of Nights · Hodder & Stoughton, 1962 · UK"},{"file":"charles-eric-maine-the-darkest-of-nights-us-paperback.jpg","format":"paperback","label":"Mass Market","year":1968,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-SurvivalMargin.jpg","detail":"Survival Margin · Fawcett Gold Medal, 1968 · US"}],"Charles Eric Maine::Never Let Up":[{"file":"charles-eric-maine-never-let-up-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1964,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-Never.jpg","detail":"Never Let Up · Hodder & Stoughton, 1964 · UK"}],"Charles Eric Maine::B.E.A.S.T.: Biological Evolutionary Animal Simulation Test":[{"file":"charles-eric-maine-beast-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1966,"source":"https://sf-encyclopedia.com/gallery.php?id=MaineCE-BEAST.jpg","detail":"B.E.A.S.T.: Biological Evolutionary Animal Simulation Test · Hodder & Stoughton, 1966 · UK"},{"file":"charles-eric-maine-beast-paperback.jpg","format":"paperback","label":"Mass Market","year":1967,"source":"https://www.abebooks.com/first-edition/B.E.A.S.T-Charles-Eric-Maine-Ballantine-Books/30906309720/bd","detail":"B.E.A.S.T. · Ballantine Books, 1967 · US"}],"Charles Eric Maine::The Random Factor":[{"file":"charles-eric-maine-the-random-factor-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1971,"source":"https://sf-encyclopedia.com/gallery.php?id=Maine-Random.jpg","detail":"The Random Factor · Hodder & Stoughton, 1971 · UK"}]});

Object.assign(bookCovers,{
 "John D. MacDonald::The Brass Cupcake": [
  {
   "format": "paperback",
   "file": "john-d-macdonald-the-brass-cupcake-paperback.jpg",
   "source": "https://mysterytribune.com/gold-medal-paperbacks/",
   "year": 1950,
   "label": "Mass Market"
  }
 ],
 "John D. MacDonald::The Deep Blue Good-by": [
  {
   "format": "paperback",
   "file": "john-d-macdonald-the-deep-blue-good-by-paperback.jpg",
   "source": "https://en.wikipedia.org/wiki/The_Deep_Blue_Good-by",
   "year": 1964,
   "label": "Mass Market"
  }
 ],
 "John D. MacDonald::Nightmare in Pink": [
  {
   "format": "paperback",
   "file": "john-d-macdonald-nightmare-in-pink-paperback.jpg",
   "source": "https://en.wikipedia.org/wiki/Nightmare_in_Pink",
   "year": 1964,
   "label": "Mass Market"
  }
 ],
 "John D. MacDonald::A Purple Place for Dying": [
  {
   "format": "paperback",
   "file": "john-d-macdonald-a-purple-place-for-dying-paperback.jpg",
   "source": "https://www.existentialennui.com/2012/12/travis-mcgee-in-purple-place-for-dying.html",
   "year": 1964,
   "label": "Mass Market"
  }
 ],
 "John D. MacDonald::The Quick Red Fox": [
  {
   "format": "paperback",
   "file": "john-d-macdonald-the-quick-red-fox-paperback.jpg",
   "source": "https://en.wikipedia.org/wiki/The_Quick_Red_Fox",
   "year": 1964,
   "label": "Mass Market"
  }
 ],
 "John D. MacDonald::Bright Orange for the Shroud": [
  {
   "format": "paperback",
   "file": "john-d-macdonald-bright-orange-for-the-shroud-paperback.jpg",
   "source": "https://en.wikipedia.org/wiki/Bright_Orange_for_the_Shroud",
   "year": 1965,
   "label": "Mass Market"
  }
 ]
});

Object.assign(bookCovers, {
 "John D. MacDonald::Murder for the Bride": [
  {
   "file": "john-d-macdonald-murder-for-the-bride-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1951,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31700268602&cm_sp=collections-_-6JIfpZg6IK9VEVa8GwY4lD_item_1_28-_-bdp"
  }
 ],
 "John D. MacDonald::Judge Me Not": [
  {
   "file": "john-d-macdonald-judge-me-not-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1951,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30888140531&cm_sp=collections-_-3sI3ao7a6zsgTiPSObApbD_item_1_18-_-bdp"
  }
 ],
 "John D. MacDonald::Wine of the Dreamers": [
  {
   "file": "john-d-macdonald-wine-of-the-dreamers-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1951,
   "source": "https://www.abebooks.com/first-edition/WINE-DREAMERS-MacDonald-John-D-Greenberg/31329177630/bd"
  },
  {
   "file": "john-d-macdonald-wine-of-the-dreamers-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1953,
   "source": "https://www.abebooks.com/first-edition/PLANET-DREAMERS-MacDonald-John-D-Pocket/31329171698/bd"
  }
 ],
 "John D. MacDonald::The Damned": [
  {
   "file": "john-d-macdonald-the-damned-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1952,
   "source": "https://www.abebooks.com/first-edition/DAMNED-MacDonald-John-D-Fawcett-Publications/31329176974/bd"
  }
 ],
 "John D. MacDonald::Ballroom of the Skies": [
  {
   "file": "john-d-macdonald-ballroom-of-the-skies-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1952,
   "source": "https://www.abebooks.com/first-edition/BALLROOM-SKIES-MacDonald-John-D-Greenberg/31329175616/bd"
  }
 ],
 "John D. MacDonald::Dead Low Tide": [
  {
   "file": "john-d-macdonald-dead-low-tide-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1953,
   "source": "https://www.abebooks.com/first-edition/Dead-Low-Tide-MacDonald-John-D/30950564984/bd"
  }
 ],
 "John D. MacDonald::The Neon Jungle": [
  {
   "file": "john-d-macdonald-the-neon-jungle-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1953,
   "source": "https://www.abebooks.com/first-edition/NEON-JUNGLE-MacDonald-John-D-Fawcett/31329174175/bd"
  }
 ],
 "John D. MacDonald::Cancel All Our Vows": [
  {
   "file": "john-d-macdonald-cancel-all-our-vows-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1953,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32021236873&cm_sp=collections-_-6OPkj02O6h6crz2n4cbM7d_item_1_7-_-bdp"
  }
 ],
 "John D. MacDonald::All These Condemned": [
  {
   "file": "john-d-macdonald-all-these-condemned-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1954,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31259974542&cm_sp=collections-_-3sI3ao7a6zsgTiPSObApbD_item_1_16-_-bdp"
  }
 ],
 "John D. MacDonald::Area of Suspicion": [
  {
   "file": "john-d-macdonald-area-of-suspicion-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1954,
   "source": "https://www.abebooks.com/Area-Suspicion-MacDonald-John-D-Pub/31792185966/bd"
  }
 ],
 "John D. MacDonald::Contrary Pleasure": [
  {
   "file": "john-d-macdonald-contrary-pleasure-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1954,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32507881043&ref_=o_4_pbo"
  },
  {
   "file": "john-d-macdonald-contrary-pleasure-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1955,
   "source": "https://www.abebooks.com/Contrary-Pleasure-John-D-MacDonald-Popular/32341073916/bd"
  }
 ],
 "John D. MacDonald::A Bullet for Cinderella": [
  {
   "file": "john-d-macdonald-a-bullet-for-cinderella-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1955,
   "source": "https://www.abebooks.com/BULLET-CINDERELLA-John-D-Macdonald-Publishing/31064926010/bd"
  }
 ],
 "John D. MacDonald::Cry Hard, Cry Fast": [
  {
   "file": "john-d-macdonald-cry-hard-cry-fast-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1955,
   "source": "https://www.abebooks.com/Cry-Hard-Fast-John-D-MacDonald/32272231560/bd"
  }
 ],
 "John D. MacDonald::April Evil": [
  {
   "file": "john-d-macdonald-april-evil-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1956,
   "source": "https://www.abebooks.com/signed-first-edition/April-Evil-MacDonald-John-D-New/32212174512/bd"
  }
 ],
 "John D. MacDonald::Border Town Girl": [
  {
   "file": "john-d-macdonald-border-town-girl-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1956,
   "source": "https://www.abebooks.com/first-edition/BORDER-TOWN-GIRL-MacDonald-John-D/31329175110/bd"
  }
 ],
 "John D. MacDonald::Murder in the Wind": [
  {
   "file": "john-d-macdonald-murder-in-the-wind-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1956,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31552749937&cm_sp=collections-_-5zBGIuUNONPEVhQlBUyrev_item_1_31-_-bdp"
  }
 ],
 "John D. MacDonald::You Live Once": [
  {
   "file": "john-d-macdonald-you-live-once-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1956,
   "source": "https://www.abebooks.com/first-edition/Live-Once-MacDonald-John-D-Popular/31928999131/bd"
  }
 ],
 "John D. MacDonald::The Empty Trap": [
  {
   "file": "john-d-macdonald-the-empty-trap-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://www.abebooks.co.uk/first-edition/Empty-Trap-Popular-Library.%23830-MacDonald-John/31698427423/bd"
  }
 ],
 "John D. MacDonald::A Man of Affairs": [
  {
   "file": "john-d-macdonald-a-man-of-affairs-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://www.ebay.com/itm/177533303179"
  }
 ],
 "John D. MacDonald::The Deceivers": [
  {
   "file": "john-d-macdonald-the-deceivers-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1958,
   "source": "https://www.abebooks.com/first-edition/Deceivers-John-D-MacDonald-Publishing-Company/32274637767/bd"
  }
 ],
 "John D. MacDonald::Clemmie": [
  {
   "file": "john-d-macdonald-clemmie-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1958,
   "source": "https://www.abebooks.com/first-edition/Clemmie-MacDonald-John-D-Gold-Medal/30994015058/bd"
  }
 ],
 "John D. MacDonald::The Executioners": [
  {
   "file": "john-d-macdonald-the-executioners-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1958,
   "source": "https://www.abebooks.com/first-edition/Executioners-Filmed-Cape-Fear-Macdonald-John/30548862909/bd"
  }
 ],
 "John D. MacDonald::Soft Touch": [
  {
   "file": "john-d-macdonald-soft-touch-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1958,
   "source": "https://www.abebooks.com/first-edition/Soft-Touch-MacDonald-John-D-NY/30957390061/bd"
  }
 ],
 "John D. MacDonald::Deadly Welcome": [
  {
   "file": "john-d-macdonald-deadly-welcome-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1959,
   "source": "https://www.abebooks.com/first-edition/DEADLY-WELCOME-MacDonald-John-D-Publishing/31329173269/bd"
  }
 ],
 "John D. MacDonald::Please Write for Details": [
  {
   "file": "john-d-macdonald-please-write-for-details-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1959,
   "source": "https://www.abebooks.co.uk/first-edition/Please-Write-Details-MacDONALD-John-D/31368423279/bd"
  }
 ],
 "John D. MacDonald::The Crossroads": [
  {
   "file": "john-d-macdonald-the-crossroads-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1959,
   "source": "https://www.abebooks.com/first-edition/CROSSROADS-MacDonald-John-D-Simon-Schuster/31900078950/bd"
  },
  {
   "file": "john-d-macdonald-the-crossroads-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1960,
   "source": "https://www.dpspbs.com/advSearchResults.php?action=browse&category_id=317&orderBy=author&recordsLength=25&view=list&p=5"
  }
 ],
 "John D. MacDonald::Death Trap": [
  {
   "file": "john-d-macdonald-death-trap-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  }
 ],
 "John D. MacDonald::The Beach Girls": [
  {
   "file": "john-d-macdonald-the-beach-girls-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1959,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  }
 ],
 "John D. MacDonald::A Key to the Suite": [
  {
   "file": "john-d-macdonald-a-key-to-the-suite-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1962,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  }
 ],
 "John D. MacDonald::Where Is Janice Gantry?": [
  {
   "file": "john-d-macdonald-where-is-janice-gantry-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1961,
   "source": "https://www.dpspbs.com/searchResults.php?category_id=289&action=browse&recordsLength=25&view=list&orderBy="
  }
 ],
 "John D. MacDonald::Barrier Island": [
  {
   "file": "john-d-macdonald-barrier-island-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1986,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  }
 ],
 "John D. MacDonald::The Good Old Stuff": [
  {
   "file": "john-d-macdonald-the-good-old-stuff-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  }
 ],
 "John D. MacDonald::The Green Ripper": [
  {
   "file": "john-d-macdonald-the-green-ripper-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1979,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  }
 ],
 "John D. MacDonald::The Lonely Silver Rain": [
  {
   "file": "john-d-macdonald-the-lonely-silver-rain-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1985,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  }
 ],
 "John D. MacDonald::Free Fall in Crimson": [
  {
   "file": "john-d-macdonald-free-fall-in-crimson-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1981,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  }
 ],
 "John D. MacDonald::The End of the Night": [
  {
   "file": "john-d-macdonald-the-end-of-the-night-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1960,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30093572376&ref_=o_5_sc"
  },
  {
   "file": "john-d-macdonald-the-end-of-the-night-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1961,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30620129381&cm_sp=collections-_-bK1539mBtqR2iJnIcVSJF_item_1_47-_-bdp"
  }
 ],
 "John D. MacDonald::One Monday We Killed Them All": [
  {
   "file": "john-d-macdonald-one-monday-we-killed-them-all-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1961,
   "source": "https://www.abebooks.com/first-edition/Monday-Killed-MacDonald-John-D-Fawcett/32171320120/bd"
  }
 ],
 "John D. MacDonald::Slam the Big Door": [
  {
   "file": "john-d-macdonald-slam-the-big-door-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1960,
   "source": "https://www.midwaybook.com/searchResults.php?action=browse&category_id=241&orderBy=author&recordsLength=25&p=8"
  }
 ],
 "John D. MacDonald::I Could Go on Singing": [
  {
   "file": "john-d-macdonald-i-could-go-on-singing-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1963,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=1264725808&cm_sp=collections-_-4dp9dmBBKWUCEWtAMieYMc_item_1_19-_-bdp"
  }
 ],
 "John D. MacDonald::The Drowner": [
  {
   "file": "john-d-macdonald-the-drowner-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1963,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32499480127"
  }
 ],
 "John D. MacDonald::The Girl, the Gold Watch & Everything": [
  {
   "file": "john-d-macdonald-the-girl-the-gold-watch-and-everything-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1962,
   "source": "https://www.dpspbs.com/searchResults.php?category_id=289&action=browse&recordsLength=25&view=list&orderBy="
  }
 ],
 "John D. MacDonald::The Last One Left": [
  {
   "file": "john-d-macdonald-the-last-one-left-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1966,
   "source": "https://www.abebooks.com/first-edition/32509189049/bd"
  }
 ],
 "John D. MacDonald::Condominium": [
  {
   "file": "john-d-macdonald-condominium-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1977,
   "source": "https://www.abebooks.com/signed-first-edition/Condominium-MacDonald-John-D-Lippincott-Philadelphia/31801140282/bd"
  }
 ],
 "John D. MacDonald::The Price of Murder": [
  {
   "file": "john-d-macdonald-the-price-of-murder-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://www.abebooks.com/first-edition/PRICE-MURDER-John-D-MacDonald-New/3913914226/bd"
  }
 ],
 "John D. MacDonald::Pale Gray for Guilt": [
  {
   "file": "john-d-macdonald-pale-gray-for-guilt-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1968,
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=219&p=18"
  }
 ],
 "John D. MacDonald::A Tan and Sandy Silence": [
  {
   "file": "john-d-macdonald-a-tan-and-sandy-silence-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1972,
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=219&p=18"
  }
 ],
 "John D. MacDonald::Dress Her in Indigo": [
  {
   "file": "john-d-macdonald-dress-her-in-indigo-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1969,
   "source": "https://www.abebooks.com/first-edition/Dress-Indigo-MacDONALD-John-D-Fawcett/31968375930/bd"
  }
 ],
 "John D. MacDonald::The Long Lavender Look": [
  {
   "file": "john-d-macdonald-the-long-lavender-look-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1970,
   "source": "https://www.abebooks.com/first-edition/Long-Lavender-Look-John-D-MacDonald/32325146335/bd"
  }
 ],
 "John D. MacDonald::One Fearful Yellow Eye": [
  {
   "file": "john-d-macdonald-one-fearful-yellow-eye-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1966,
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=219&p=17"
  }
 ],
 "John D. MacDonald::The Girl in the Plain Brown Wrapper": [
  {
   "file": "john-d-macdonald-the-girl-in-the-plain-brown-wrapper-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1968,
   "source": "https://www.abebooks.fr/edition-originale/Girl-Plain-Brown-Wrapper-Travis-McGee/31704943626/bd"
  }
 ],
 "John D. MacDonald::The Turquoise Lament": [
  {
   "file": "john-d-macdonald-the-turquoise-lament-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1973,
   "source": "https://www.abebooks.com/first-edition/Turquoise-Lament-John-D-MacDonald-J.B/31711720612/bd"
  }
 ],
 "John D. MacDonald::The Dreadful Lemon Sky": [
  {
   "file": "john-d-macdonald-the-dreadful-lemon-sky-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://www.abebooks.com/first-edition/Dreadful-Lemon-Sky-MacDonald-John-D/31711049023/bd"
  }
 ],
 "John D. MacDonald::The Empty Copper Sea": [
  {
   "file": "john-d-macdonald-the-empty-copper-sea-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1978,
   "source": "https://www.abebooks.com/first-edition/Empty-Copper-Sea-First-Edition-MacDonald/32538270534/bd"
  }
 ],
 "John D. MacDonald::Cinnamon Skin": [
  {
   "file": "john-d-macdonald-cinnamon-skin-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://www.abebooks.com/signed-first-edition/Cinnamon-Skin-MacDonald-John-D-Harper/31096865311/bd"
  }
 ],
 "John D. MacDonald::One More Sunday": [
  {
   "file": "john-d-macdonald-one-more-sunday-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1984,
   "source": "https://www.abebooks.com/signed-first-edition/Sunday-John-MacDonald-Knopf/31552606790/bd"
  }
 ],
 "John D. MacDonald::More Good Old Stuff": [
  {
   "file": "john-d-macdonald-more-good-old-stuff-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1984,
   "source": "https://goldsborobooks.com/products/more-good-old-stuff-us-edition"
  }
 ],
 "John D. MacDonald::S*E*V*E*N": [
  {
   "file": "john-d-macdonald-s-e-v-e-n-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1971,
   "source": "https://www.betweenthecovers.com/searchResults.php?action=browse&category_id=1876&orderBy=author&recordsLength=25&p=3"
  }
 ],
 "Ed McBain::'Til Death": [
  {
   "file": "ed-mcbain-til-death-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1959,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31900077002"
  },
  {
   "file": "ed-mcbain-til-death-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1960,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=22776064297"
  }
 ],
 "Ed McBain::A Horse's Head": [
  {
   "file": "ed-mcbain-a-horses-head-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1967,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32372407595"
  }
 ],
 "Ed McBain::A Matter of Conviction": [
  {
   "file": "ed-mcbain-a-matter-of-conviction-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1959,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=724464902"
  }
 ],
 "Ed McBain::Ax": [
  {
   "file": "ed-mcbain-ax-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1964,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32483119416"
  },
  {
   "file": "ed-mcbain-ax-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1965,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31471740055"
  }
 ],
 "Ed McBain::Bread": [
  {
   "file": "ed-mcbain-bread-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1974,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=1982623989"
  }
 ],
 "Ed McBain::Buddwing": [
  {
   "file": "ed-mcbain-buddwing-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1964,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32519286833"
  }
 ],
 "Ed McBain::Calypso": [
  {
   "file": "ed-mcbain-calypso-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1979,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31271046707"
  }
 ],
 "Ed McBain::Come Winter": [
  {
   "file": "ed-mcbain-come-winter-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1973,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=3275156453"
  }
 ],
 "Ed McBain::Criminal Conversation": [
  {
   "file": "ed-mcbain-criminal-conversation-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1994,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31145099498"
  }
 ],
 "Ed McBain::Cut Me In": [
  {
   "file": "ed-mcbain-cut-me-in-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1954,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32580604550"
  }
 ],
 "Ed McBain::Danger: Dinosaurs!": [
  {
   "file": "ed-mcbain-danger-dinosaurs-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1953,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32329021473"
  }
 ],
 "Ed McBain::Doll": [
  {
   "file": "ed-mcbain-doll-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1965,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32483132844"
  },
  {
   "file": "ed-mcbain-doll-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1966,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32309094234"
  }
 ],
 "Ed McBain::Doors": [
  {
   "file": "ed-mcbain-doors-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31076126567"
  }
 ],
 "Ed McBain::Eighty Million Eyes": [
  {
   "file": "ed-mcbain-eighty-million-eyes-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1966,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=22281658742"
  },
  {
   "file": "ed-mcbain-eighty-million-eyes-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1967,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32295881065"
  }
 ],
 "Ed McBain::Every Little Crook and Nanny": [
  {
   "file": "ed-mcbain-every-little-crook-and-nanny-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1972,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32372404619"
  }
 ],
 "Ed McBain::Find the Feathered Serpent": [
  {
   "file": "ed-mcbain-find-the-feathered-serpent-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1952,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31912501562"
  }
 ],
 "Ed McBain::Fuzz": [
  {
   "file": "ed-mcbain-fuzz-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1968,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31271046706"
  },
  {
   "file": "ed-mcbain-fuzz-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1969,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32260665496"
  }
 ],
 "Ed McBain::Ghosts": [
  {
   "file": "ed-mcbain-ghosts-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1980,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32476433855"
  }
 ],
 "Ed McBain::Give the Boys a Great Big Hand": [
  {
   "file": "ed-mcbain-give-the-boys-a-great-big-hand-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1960,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32481166241"
  },
  {
   "file": "ed-mcbain-give-the-boys-a-great-big-hand-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1960,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31626721293"
  }
 ],
 "Ed McBain::Guns": [
  {
   "file": "ed-mcbain-guns-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=14533997801"
  }
 ],
 "Ed McBain::Hail to the Chief": [
  {
   "file": "ed-mcbain-hail-to-the-chief-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1973,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30966772223"
  }
 ],
 "Ed McBain::Hail, Hail, the Gang's All Here!": [
  {
   "file": "ed-mcbain-hail-hail-the-gangs-all-here-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1971,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31650228125"
  },
  {
   "file": "ed-mcbain-hail-hail-the-gangs-all-here-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1972,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32414391117"
  }
 ],
 "Ed McBain::He Who Hesitates": [
  {
   "file": "ed-mcbain-he-who-hesitates-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1965,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32562958754"
  },
  {
   "file": "ed-mcbain-he-who-hesitates-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1966,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32225023934"
  }
 ],
 "Ed McBain::Heat": [
  {
   "file": "ed-mcbain-heat-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1981,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32528752914"
  }
 ],
 "Ed McBain::I Like 'Em Tough": [
  {
   "file": "ed-mcbain-i-like-em-tough-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1958,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30706994539"
  }
 ],
 "Ed McBain::I'm Cannon—For Hire": [
  {
   "file": "ed-mcbain-im-cannon-for-hire-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1958,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32414371783"
  }
 ],
 "Ed McBain::Jigsaw": [
  {
   "file": "ed-mcbain-jigsaw-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1970,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30236351041"
  }
 ],
 "Ed McBain::Killer's Payoff": [
  {
   "file": "ed-mcbain-killers-payoff-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1958,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30844038740"
  }
 ],
 "Ed McBain::Lady Killer": [
  {
   "file": "ed-mcbain-lady-killer-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1958,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31071485119"
  }
 ],
 "Ed McBain::Lady, Lady, I Did It!": [
  {
   "file": "ed-mcbain-lady-lady-i-did-it-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1961,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32258992217"
  },
  {
   "file": "ed-mcbain-lady-lady-i-did-it-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1962,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31797560035"
  }
 ],
 "Ed McBain::Last Summer": [
  {
   "file": "ed-mcbain-last-summer-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1968,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32541302462"
  }
 ],
 "Ed McBain::Like Love": [
  {
   "file": "ed-mcbain-like-love-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1962,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32487586154"
  },
  {
   "file": "ed-mcbain-like-love-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1963,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31785794463"
  }
 ],
 "Ed McBain::Nobody Knew They Were There": [
  {
   "file": "ed-mcbain-nobody-knew-they-were-there-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1971,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31437429117"
  }
 ],
 "Ed McBain::Rocket to Luna": [
  {
   "file": "ed-mcbain-rocket-to-luna-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1953,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30860080875"
  }
 ],
 "Ed McBain::Love, Dad": [
  {
   "file": "ed-mcbain-love-dad-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1981,
   "source": "https://pictures.abebooks.com/isbn/9780517544112-us.jpg"
  }
 ],
 "Ed McBain::Runaway Black": [
  {
   "file": "ed-mcbain-runaway-black-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1954,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31821658491"
  }
 ],
 "Ed McBain::Sadie When She Died": [
  {
   "file": "ed-mcbain-sadie-when-she-died-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1972,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30885835799"
  }
 ],
 "Ed McBain::Second Ending": [
  {
   "file": "ed-mcbain-second-ending-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1956,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31655047375"
  }
 ],
 "Ed McBain::See Them Die": [
  {
   "file": "ed-mcbain-see-them-die-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1960,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31779086688"
  },
  {
   "file": "ed-mcbain-see-them-die-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1961,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30240204115"
  }
 ],
 "Ed McBain::Shotgun": [
  {
   "file": "ed-mcbain-shotgun-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1969,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32083256319"
  }
 ],
 "Ed McBain::So Long as You Both Shall Live": [
  {
   "file": "ed-mcbain-so-long-as-you-both-shall-live-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32408563802"
  }
 ],
 "Ed McBain::Sons": [
  {
   "file": "ed-mcbain-sons-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1969,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=12668061547"
  }
 ],
 "Ed McBain::Strangers When We Meet": [
  {
   "file": "ed-mcbain-strangers-when-we-meet-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1958,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32571664570"
  }
 ],
 "Ed McBain::Streets of Gold": [
  {
   "file": "ed-mcbain-streets-of-gold-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1974,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=181440526"
  }
 ],
 "Ed McBain::Ten Plus One": [
  {
   "file": "ed-mcbain-ten-plus-one-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1963,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32485656055"
  },
  {
   "file": "ed-mcbain-ten-plus-one-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1964,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30771372169"
  }
 ],
 "Ed McBain::The April Robin Murders": [
  {
   "file": "ed-mcbain-the-april-robin-murders-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1958,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=14997487723"
  }
 ],
 "Ed McBain::The Blackboard Jungle": [
  {
   "file": "ed-mcbain-the-blackboard-jungle-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1954,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32398762045"
  },
  {
   "file": "ed-mcbain-the-blackboard-jungle-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1955,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31410424606"
  }
 ],
 "Ed McBain::The Chisholms": [
  {
   "file": "ed-mcbain-the-chisholms-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32327069883"
  }
 ],
 "Ed McBain::The Con Man": [
  {
   "file": "ed-mcbain-the-con-man-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32487588937"
  }
 ],
 "Ed McBain::The Empty Hours": [
  {
   "file": "ed-mcbain-the-empty-hours-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1961,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32483127009"
  },
  {
   "file": "ed-mcbain-the-empty-hours-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1963,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31207316043"
  }
 ],
 "Ed McBain::The Evil Sleep!": [
  {
   "file": "ed-mcbain-the-evil-sleep-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1952,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31586026017"
  }
 ],
 "Ed McBain::The Heckler": [
  {
   "file": "ed-mcbain-the-heckler-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1960,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32485659664"
  },
  {
   "file": "ed-mcbain-the-heckler-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1961,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32485647389"
  }
 ],
 "Ed McBain::The Mugger": [
  {
   "file": "ed-mcbain-the-mugger-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1956,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=852966961"
  }
 ],
 "Ed McBain::The Paper Dragon": [
  {
   "file": "ed-mcbain-the-paper-dragon-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1966,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=22397474664"
  },
  {
   "file": "ed-mcbain-the-paper-dragon-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1967,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30822402952"
  }
 ],
 "Ed McBain::The Pusher": [
  {
   "file": "ed-mcbain-the-pusher-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1956,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31419455065"
  }
 ],
 "Ed McBain::The Sentries": [
  {
   "file": "ed-mcbain-the-sentries-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1965,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31329177251"
  }
 ],
 "Ed McBain::The Spiked Heel": [
  {
   "file": "ed-mcbain-the-spiked-heel-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1956,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31176362026"
  }
 ],
 "Ed McBain::Tomorrow's World": [
  {
   "file": "ed-mcbain-tomorrows-world-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1956,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32331256001"
  }
 ],
 "Ed McBain::Where There's Smoke": [
  {
   "file": "ed-mcbain-where-theres-smoke-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31400506930"
  }
 ],
 "Frank Herbert::House Atreides": [
  {
   "file": "frank-herbert-house-atreides-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1999,
   "source": "https://www.ebay.com/itm/327060906926"
  }
 ],
 "Frank Herbert::House Harkonnen": [
  {
   "file": "frank-herbert-house-harkonnen-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2000,
   "source": "https://www.ebay.com/itm/387075240383"
  }
 ],
 "Frank Herbert::House Corrino": [
  {
   "file": "frank-herbert-house-corrino-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2001,
   "source": "https://www.ebay.com/itm/206088024586"
  }
 ],
 "Frank Herbert::The Butlerian Jihad": [
  {
   "file": "frank-herbert-the-butlerian-jihad-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2002,
   "source": "https://www.ebay.com/itm/136898524992"
  }
 ],
 "Frank Herbert::The Machine Crusade": [
  {
   "file": "frank-herbert-the-machine-crusade-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2003,
   "source": "https://www.ebay.com/itm/134751216468"
  }
 ],
 "Frank Herbert::The Road to Dune": [
  {
   "file": "frank-herbert-the-road-to-dune-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2005,
   "source": "https://www.ebay.com/itm/176878065362"
  }
 ],
 "Frank Herbert::Hunters of Dune": [
  {
   "file": "frank-herbert-hunters-of-dune-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2006,
   "source": "https://www.ebay.com/itm/405651946111"
  }
 ],
 "Frank Herbert::Sandworms of Dune": [
  {
   "file": "frank-herbert-sandworms-of-dune-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2007,
   "source": "https://www.ebay.com/itm/157612505514"
  }
 ],
 "Frank Herbert::Paul of Dune": [
  {
   "file": "frank-herbert-paul-of-dune-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2008,
   "source": "https://www.ebay.com/itm/396821915562"
  }
 ],
 "Frank Herbert::The Winds of Dune": [
  {
   "file": "frank-herbert-the-winds-of-dune-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2009,
   "source": "https://www.ebay.com/itm/167997656680"
  }
 ],
 "Frank Herbert::Sisterhood of Dune": [
  {
   "file": "frank-herbert-sisterhood-of-dune-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2012,
   "source": "https://www.ebay.com/itm/157658467177"
  }
 ],
 "Dean Koontz::The Crimson Witch": [
  {
   "file": "dean-koontz-the-crimson-witch-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1971,
   "source": "https://www.ebay.com.au/itm/267824448586"
  }
 ],
 "Dean Koontz::Blood Risk": [
  {
   "file": "dean-koontz-blood-risk-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1973,
   "source": "https://www.ebay.ie/itm/317033280530"
  }
 ],
 "Dean Koontz::The Wall of Masks": [
  {
   "file": "dean-koontz-the-wall-of-masks-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://www.ebay.ie/itm/166104040116"
  }
 ],
 "Dean Koontz::The Face of Fear": [
  {
   "file": "dean-koontz-the-face-of-fear-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1977,
   "source": "https://www.ebay.ie/itm/227555659626"
  }
 ],
 "Dean Koontz::The Door to December": [
  {
   "file": "dean-koontz-the-door-to-december-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1985,
   "source": "Scott's copy"
  }
 ],
 "Robert Ludlum::The Hades Factor": [
  {
   "file": "robert-ludlum-the-hades-factor-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2000,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312264376"
  }
 ],
 "Robert Ludlum::The Cassandra Compact": [
  {
   "file": "robert-ludlum-the-cassandra-compact-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2001,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312253431"
  }
 ],
 "Robert Ludlum::The Janson Directive": [
  {
   "file": "robert-ludlum-the-janson-directive-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2002,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312253486"
  },
  {
   "file": "robert-ludlum-the-janson-directive-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2003,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312989385"
  }
 ],
 "Robert Ludlum::The Paris Option": [
  {
   "file": "robert-ludlum-the-paris-option-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2002,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312289874"
  }
 ],
 "Robert Ludlum::The Altman Code": [
  {
   "file": "robert-ludlum-the-altman-code-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2003,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312289904"
  }
 ],
 "Robert Ludlum::The Tristan Betrayal": [
  {
   "file": "robert-ludlum-the-tristan-betrayal-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2003,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312316693"
  },
  {
   "file": "robert-ludlum-the-tristan-betrayal-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2004,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312990688"
  }
 ],
 "Robert Ludlum::The Lazarus Vendetta": [
  {
   "file": "robert-ludlum-the-lazarus-vendetta-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2004,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312316792"
  }
 ],
 "Robert Ludlum::The Ambler Warning": [
  {
   "file": "robert-ludlum-the-ambler-warning-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2005,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312316716"
  },
  {
   "file": "robert-ludlum-the-ambler-warning-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2006,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312990695"
  }
 ],
 "Robert Ludlum::The Bancroft Strategy": [
  {
   "file": "robert-ludlum-the-bancroft-strategy-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2006,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312316730"
  },
  {
   "file": "robert-ludlum-the-bancroft-strategy-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2007,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312990701"
  }
 ],
 "Ray Bradbury::The Vintage Bradbury": [
  {
   "file": "ray-bradbury-the-vintage-bradbury-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 1965,
   "source": "https://www.abebooks.com/servlet/SearchResults?an=Ray+Bradbury&tn=The+Vintage+Bradbury"
  }
 ],
 "Ray Bradbury::The Mummies of Guanajuato": [
  {
   "file": "ray-bradbury-the-mummies-of-guanajuato-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1978,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780810913257"
  }
 ],
 "Ray Bradbury::The Ghosts of Forever": [
  {
   "file": "ray-bradbury-the-ghosts-of-forever-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1980,
   "source": "https://www.abebooks.com/servlet/SearchResults?an=Ray+Bradbury&tn=The+Ghosts+of+Forever"
  }
 ],
 "Ray Bradbury::Bradbury Stories: 100 of His Most Celebrated Tales": [
  {
   "file": "ray-bradbury-bradbury-stories-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2003,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780060542429"
  },
  {
   "file": "ray-bradbury-bradbury-stories-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2005,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780060544881"
  }
 ],
 "Ray Bradbury::The Day It Rained Forever": [
  {
   "file": "ray-bradbury-the-day-it-rained-forever-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1963,
   "source": "https://www.abebooks.com/servlet/SearchResults?an=Ray+Bradbury&tn=The+Day+It+Rained+Forever"
  }
 ],
 "Ray Bradbury::Match to Flame: The Fictional Paths to Fahrenheit 451": [
  {
   "file": "ray-bradbury-match-to-flame-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2006,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9781887368865"
  }
 ],
 "Charles Eric Maine::The Trouble with Ruth": [
  {
   "file": "charles-eric-maine-the-trouble-with-ruth-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1960,
   "source": "https://www.abebooks.com/servlet/SearchResults?an=Charles+Eric+Maine&tn=The+Trouble+with+Ruth"
  }
 ],
 "Charles Eric Maine::Thirst!": [
  {
   "file": "charles-eric-maine-thirst-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1977,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780722157206"
  }
 ],
 "Charles Eric Maine::Alph": [
  {
   "file": "charles-eric-maine-alph-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1972,
   "source": "https://www.abebooks.com/servlet/SearchResults?an=Charles+Eric+Maine&tn=Alph"
  },
  {
   "file": "charles-eric-maine-alph-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1972,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345029041"
  }
 ],
 "Charles Eric Maine::The Big Death": [
  {
   "file": "charles-eric-maine-the-big-death-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1978,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780722157190"
  }
 ],
 "Greg Bear::The Mongoliad: Book Two": [
  {
   "file": "greg-bear-the-mongoliad-book-two-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2012,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9781612185606"
  }
 ],
 "Greg Bear::The Mongoliad: Book Three": [
  {
   "file": "greg-bear-the-mongoliad-book-three-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2013,
   "source": "https://www.abebooks.com/servlet/SearchResults?an=Greg+Bear&tn=The+Mongoliad+Book+Three"
  }
 ],
 "Frederik Pohl::Demon in the Skull": [
  {
   "file": "frederik-pohl-demon-in-the-skull-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1984,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780879979393"
  }
 ],
 "Frederik Pohl::Edge of the City": [
  {
   "file": "frederik-pohl-edge-of-the-city-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://www.abebooks.com/servlet/SearchResults?an=Frederik+Pohl&tn=Edge+of+the+City"
  }
 ],
 "Dan Simmons::Banished Dreams": [
  {
   "file": "dan-simmons-banished-dreams-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1990,
   "source": "https://www.abebooks.com/servlet/SearchResults?an=Dan+Simmons&tn=Banished+Dreams&kn=Roadkill"
  }
 ]
});

Object.assign(bookCovers,{
 "Ian Fleming::Casino Royale": [
  {"format": "hardcover", "file": "ian-fleming-casino-royale-hardcover.jpg", "source": "https://www.abebooks.com/Casino-Royale-Fleming-Ian-Macmillan-New/32231722500/bd", "year": 1954, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-casino-royale-paperback.jpg", "source": "https://www.biblio.com/book/casino-royale-fleming-ian/d/1563028372", "year": 1955, "label": "Mass Market"}
 ],
 "Ian Fleming::Live and Let Die": [
  {"format": "hardcover", "file": "ian-fleming-live-and-let-die-hardcover.jpg", "source": "https://www.biblio.com/book/live-die-fleming-ian/d/1575117078", "year": 1955, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-live-and-let-die-paperback.jpg", "source": "https://www.abebooks.com/first-edition/Live-FLEMING-Ian-Perma-Books/31207207829/bd", "year": 1956, "label": "Mass Market"}
 ],
 "Ian Fleming::Moonraker": [
  {"format": "hardcover", "file": "ian-fleming-moonraker-hardcover.jpg", "source": "https://www.abebooks.com/Moonraker-Fleming-Ian-Macmillan-New-York/32091368438/bd", "year": 1955, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-moonraker-paperback.jpg", "source": "https://www.abebooks.com/first-edition/Moonraker-Fleming-Ian-Permabooks-New-York/32342750833/bd", "year": 1957, "label": "Mass Market"}
 ],
 "Ian Fleming::Diamonds Are Forever": [
  {"format": "hardcover", "file": "ian-fleming-diamonds-are-forever-hardcover.jpg", "source": "https://www.abebooks.co.uk/Diamonds-Forever-Fleming-Ian-Macmillan-Company/32520066505/bd", "year": 1956, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-diamonds-are-forever-paperback.jpg", "source": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Diamonds_Are_Forever_%281st_pb_ed%29.jpg", "year": 1957, "label": "Mass Market"}
 ],
 "Ian Fleming::From Russia, With Love": [
  {"format": "hardcover", "file": "ian-fleming-from-russia-with-love-hardcover.jpg", "source": "https://www.biblio.com/book/russia-love-fleming-ian/d/1433297831", "year": 1957, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-from-russia-with-love-paperback.jpg", "source": "https://www.abebooks.com/first-edition/Russia-Love-Fleming-Ian-Signet-S1563/31021723078/bd", "year": 1958, "label": "Mass Market"}
 ],
 "Ian Fleming::Dr. No": [
  {"format": "hardcover", "file": "ian-fleming-dr-no-hardcover.jpg", "source": "https://www.abebooks.com/first-edition/Doctor-Ian-Fleming-Macmillan/32231649088/bd", "year": 1958, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-dr-no-paperback.jpg", "source": "https://static.wixstatic.com/media/d5ac1c_ab99de6b084d4679b882c0e25999cf5e~mv2.png", "year": 1959, "label": "Mass Market"}
 ],
 "Ian Fleming::Goldfinger": [
  {"format": "hardcover", "file": "ian-fleming-goldfinger-hardcover.jpg", "source": "https://www.abebooks.com/first-edition/Goldfinger-FLEMING-Ian-Lancaster-1908-1964-New/32380726471/bd", "year": 1959, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-goldfinger-paperback.jpg", "source": "https://www.007magazine.co.uk/factfiles/factfiles_us_paperbacks.htm", "year": 1960, "label": "Mass Market"}
 ],
 "Ian Fleming::For Your Eyes Only": [
  {"format": "hardcover", "file": "ian-fleming-for-your-eyes-only-hardcover.jpg", "source": "https://www.abebooks.com/first-edition/Your-Eyes-Only-Ian-Fleming-Viking/32441653067/bd", "year": 1960, "label": "Hardcover"}
 ],
 "Ian Fleming::Thunderball": [
  {"format": "hardcover", "file": "ian-fleming-thunderball-hardcover.jpg", "source": "https://www.abebooks.com/first-edition/Thunderball-Ian-Fleming-Viking-Press-New/31374246516/bd", "year": 1961, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-thunderball-paperback.jpg", "source": "https://i.ebayimg.com/images/g/rWcAAeSwrmVqK3Yy/s-l1600.jpg", "year": 1962, "label": "Mass Market"}
 ],
 "Ian Fleming::The Spy Who Loved Me": [
  {"format": "hardcover", "file": "ian-fleming-the-spy-who-loved-me-hardcover.jpg", "source": "https://www.abebooks.com/first-edition/Spy-Loved-Ian-Fleming-Viking-Press/32381514463/bd", "year": 1962, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-the-spy-who-loved-me-paperback.jpg", "source": "https://www.abebooks.com/first-edition/Spy-Who-Loved-Signet-Book-D2280/31503111645/bd", "year": 1963, "label": "Mass Market"}
 ],
 "Ian Fleming::On Her Majesty's Secret Service": [
  {"format": "hardcover", "file": "ian-fleming-on-her-majestys-secret-service-hardcover.jpg", "source": "https://www.abebooks.com/first-edition/Her-Majestys-Secret-Service-Ian-Fleming/32505164217/bd", "year": 1963, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-on-her-majestys-secret-service-paperback.jpg", "source": "https://www.abebooks.com/first-edition/Her-Majestys-Secret-Service-Fleming-Ian/31671248035/bd", "year": 1964, "label": "Mass Market"}
 ],
 "Ian Fleming::You Only Live Twice": [
  {"format": "hardcover", "file": "ian-fleming-you-only-live-twice-hardcover.jpg", "source": "https://www.abebooks.com/first-edition/You-Live-Twice-Fleming-Ian-New/21123201342/bd", "year": 1964, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-you-only-live-twice-paperback.jpg", "source": "https://www.harringtonbooks.co.uk/pages/books/73982/ian-lancaster-fleming/you-only-live-twice-2", "year": 1965, "label": "Mass Market"}
 ],
 "Ian Fleming::The Man with the Golden Gun": [
  {"format": "hardcover", "file": "ian-fleming-the-man-with-the-golden-gun-hardcover.jpg", "source": "https://bibliopolis.com/pages/harringtonrarebooks/books/67456/ian-lancaster-fleming/the-man-with-the-golden-gun", "year": 1965, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-the-man-with-the-golden-gun-paperback.jpg", "source": "https://www.abebooks.com/first-edition/Man-Golden-Gun-Fleming-Ian-Signet/31688481044/bd", "year": 1966, "label": "Mass Market"}
 ],
 "Ian Fleming::Octopussy and The Living Daylights": [
  {"format": "hardcover", "file": "ian-fleming-octopussy-and-the-living-daylights-hardcover.jpg", "source": "https://www.harringtonbooks.co.uk/pages/books/67511/ian-lancaster-fleming/octopussy", "year": 1966, "label": "Hardcover"},
  {"format": "paperback", "file": "ian-fleming-octopussy-and-the-living-daylights-paperback.jpg", "source": "https://www.harringtonbooks.co.uk/pages/books/72812/ian-lancaster-fleming/octopussy-and-the-living-daylights", "year": 1967, "label": "Mass Market"}
 ],
 "Ian Fleming::Chitty-Chitty-Bang-Bang": [
  {"format": "hardcover", "file": "ian-fleming-chitty-chitty-bang-bang-hardcover.jpg", "source": "https://www.abebooks.com/first-edition/Chitty-Chitty-Bang-Bang-Magical-Ian-Fleming-Random/31579138289/bd", "year": 1964, "label": "Hardcover"}
 ],
 "Ian Fleming::Colonel Sun": [
  {"format": "hardcover", "file": "ian-fleming-colonel-sun-hardcover.jpg", "source": "https://www.abebooks.com/first-edition/Colonel-Sun-James-Bond-Adventure-Amis/31903869097/bd", "year": 1968, "label": "Hardcover"}
 ]
});
Object.assign(bookCovers,{"John Wyndham::The Secret People":[{"file":"john-wyndham-the-secret-people-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1935,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-SecretPeople.jpg","detail":"George Newnes UK, 1935"},{"file":"john-wyndham-the-secret-people-paperback.jpg","format":"paperback","label":"Mass Market","year":1964,"source":"https://sf-encyclopedia.com/gallery.php?id=HarrisJB-SecretPeople.jpg","detail":"Lancer US, 1964; as The Secret People"}],"John Wyndham::Planet Plane":[{"file":"john-wyndham-planet-plane-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1936,"source":"https://sf-encyclopedia.com/gallery.php?id=147364.jpg","detail":"George Newnes UK, 1936"}],"John Wyndham::The Day of the Triffids":[{"file":"john-wyndham-the-day-of-the-triffids-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1951,"source":"https://sf-encyclopedia.com/gallery.php?id=135250_1.jpg","detail":"Doubleday US, 1951"},{"file":"john-wyndham-the-day-of-the-triffids-paperback.jpg","format":"paperback","label":"Mass Market","year":1952,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-RevoltTriffids.jpg","detail":"Popular Library US, 1952; as Revolt of the Triffids"}],"John Wyndham::The Kraken Wakes":[{"file":"john-wyndham-the-kraken-wakes-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1953,"source":"https://sf-encyclopedia.com/gallery.php?id=126411.jpg","detail":"Michael Joseph UK, 1953"}],"John Wyndham::Jizzle":[{"file":"john-wyndham-jizzle-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1954,"source":"https://sf-encyclopedia.com/gallery.php?id=139322.jpg","detail":"Dennis Dobson UK, 1954"}],"John Wyndham::The Chrysalids":[{"file":"john-wyndham-the-chrysalids-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1955,"source":"https://sf-encyclopedia.com/gallery.php?id=153567.jpg","detail":"Ballantine US, 1955; as Re-Birth"}],"John Wyndham::The Seeds of Time":[{"file":"john-wyndham-the-seeds-of-time-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1956,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-SeedsOfTime.jpg","detail":"Michael Joseph UK, 1956"}],"John Wyndham::Tales of Gooseflesh and Laughter":[{"file":"john-wyndham-tales-of-gooseflesh-and-laughter-paperback.jpg","format":"paperback","label":"Mass Market","year":1956,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-Gooseflesh.jpg","detail":"Ballantine US, 1956"}],"John Wyndham::The Midwich Cuckoos":[{"file":"john-wyndham-the-midwich-cuckoos-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1957,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-Midwich.jpg","detail":"Michael Joseph UK, 1957"}],"John Wyndham::The Outward Urge":[{"file":"john-wyndham-the-outward-urge-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1959,"source":"https://sf-encyclopedia.com/gallery.php?id=140020.jpg","detail":"Michael Joseph UK, 1959"}],"John Wyndham::Trouble with Lichen":[{"file":"john-wyndham-trouble-with-lichen-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1960,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-Lichen.jpg","detail":"Michael Joseph UK, 1960"}],"John Wyndham::Consider Her Ways and Others":[{"file":"john-wyndham-consider-her-ways-and-others-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1961,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-Consider.jpg","detail":"Michael Joseph UK, 1961"}],"John Wyndham::The Infinite Moment":[{"file":"john-wyndham-the-infinite-moment-paperback.jpg","format":"paperback","label":"Mass Market","year":1961,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-Infinite.jpg","detail":"Ballantine US, 1961"}],"John Wyndham::Chocky":[{"file":"john-wyndham-chocky-paperback.jpg","format":"paperback","label":"Mass Market","year":1968,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-Chocky.jpg","detail":"Ballantine US, 1968"}],"John Wyndham::Sleepers of Mars":[{"file":"john-wyndham-sleepers-of-mars-paperback.jpg","format":"paperback","label":"Mass Market","year":1973,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-Sleepers.jpg","detail":"Coronet UK, 1973"}],"John Wyndham::Wanderers of Time":[{"file":"john-wyndham-wanderers-of-time-paperback.jpg","format":"paperback","label":"Mass Market","year":1973,"source":"https://sf-encyclopedia.com/gallery.php?id=Beynon-Wanderers.jpg","detail":"Coronet UK, 1973"}],"John Wyndham::The Best of John Wyndham":[{"file":"john-wyndham-the-best-of-john-wyndham-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1975,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-ManBeyond.jpg","detail":"Michael Joseph UK, 1975; as The Man from Beyond and Other Stories"}],"John Wyndham::Exiles on Asperus":[{"file":"john-wyndham-exiles-on-asperus-paperback.jpg","format":"paperback","label":"Mass Market","year":1979,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-Exiles.jpg","detail":"Coronet UK, 1979"}],"John Wyndham::Web":[{"file":"john-wyndham-web-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1979,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-Web.jpg","detail":"Michael Joseph UK, 1979"}],"John Wyndham::No Place Like Earth":[{"file":"john-wyndham-no-place-like-earth-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2003,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-NoPlace.jpg","detail":"Darkside Press US, 2003"}],"John Wyndham::Logical Fantasy: The Many Worlds of John Wyndham":[{"file":"john-wyndham-logical-fantasy-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2024,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-LogicalFantasy.jpg","detail":"Subterranean Press US, 2024"}],"John Wyndham::Technical Slip: Collected Stories":[{"file":"john-wyndham-technical-slip-paperback.jpg","format":"paperback","label":"Trade","year":2024,"source":"https://sf-encyclopedia.com/gallery.php?id=Wyndham-TechSlip.jpg","detail":"Modern Library US, 2024"}]});

Object.assign(bookCovers,{
 "Alistair MacLean::The Guns of Navarone": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-the-guns-of-navarone-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Guns-Navarone-First-American-Edition-Printing/32509285569/bd",
   "year": 1957,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-the-guns-of-navarone-paperback.jpg",
   "source": "https://www.abebooks.com/Guns-Navarone-Alistair-MacLean-Permabooks-New/31097944630/bd",
   "year": 1957,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::South by Java Head": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-south-by-java-head-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/South-Java-Head-Maclean-Alistair-Doubleday/31888270894/bd",
   "year": 1958,
   "label": "Hardcover"
  }
 ],
 "Alistair MacLean::Night Without End": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-night-without-end-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Night-End-Alistair-MacLean-First-American/32404135490/bd",
   "year": 1960,
   "label": "Hardcover"
  }
 ],
 "Alistair MacLean::Fear Is the Key": [
  {
   "format": "paperback",
   "file": "alistair-maclean-fear-is-the-key-paperback.jpg",
   "source": "https://www.abebooks.com/FEAR-KEY-MacLean-Alistair-Pocket-Cardinal/6186254825/bd",
   "year": 1963,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::The Satan Bug": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-the-satan-bug-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Satan-Bug-Stuart-Ian-MacLean-Alistair/31109985147/bd",
   "year": 1962,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-the-satan-bug-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/SATAN-BUG-Stuart-Ian-Alistair-MacLean/31475024485/bd",
   "year": 1963,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::Ice Station Zebra": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-ice-station-zebra-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Ice-Station-Zebra-MacLean-Alistair-Doubleday/32345648070/bd",
   "year": 1963,
   "label": "Hardcover"
  }
 ],
 "Alistair MacLean::When Eight Bells Toll": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-when-eight-bells-toll-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/When-Eight-Bells-Toll-Alistair-MacLean/32391399340/bd",
   "year": 1966,
   "label": "Hardcover"
  }
 ],
 "Alistair MacLean::Where Eagles Dare": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-where-eagles-dare-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Where-Eagles-Dare-Alistair-MacLean-Doubleday/32574875068/bd",
   "year": 1967,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-where-eagles-dare-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/Where-Eagles-Dare-MacLean-Alistair-Fawcett/32263198565/bd",
   "year": 1968,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::Force 10 from Navarone": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-force-10-from-navarone-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Force-Navarone-Alistair-MacLean-First-U.S/32428953446/bd",
   "year": 1968,
   "label": "Hardcover"
  }
 ],
 "Alistair MacLean::Puppet on a Chain": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-puppet-on-a-chain-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Puppet-Chain-MacLean-Alistair-Doubleday-New/31752185239/bd",
   "year": 1969,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-puppet-on-a-chain-paperback.jpg",
   "source": "https://www.abebooks.com/Puppet-Chain-44901482095-M148295CAFCB-MacLean-Alistair/32544500393/bd",
   "year": 1970,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::Caravan to Vaccarès": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-caravan-to-vaccares-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Caravan-Vaccares-Alistair-MacLean-First-U.S/30252688891/bd",
   "year": 1970,
   "label": "Hardcover"
  }
 ],
 "Alistair MacLean::Bear Island": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-bear-island-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Bear-Island-MacLean-Alistair-Doubleday-Garden/32575203309/bd",
   "year": 1971,
   "label": "Hardcover"
  }
 ],
 "Alistair MacLean::The Way to Dusty Death": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-the-way-to-dusty-death-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Way-Dusty-Death-MACLEAN-ALISTAIR-DOUBLEDAY/879925778/bd",
   "year": 1973,
   "label": "Hardcover"
  }
 ],
 "Alistair MacLean::Breakheart Pass": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-breakheart-pass-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Breakheart-Pass-Alistair-Maclean-Doubleday/32073954679/bd",
   "year": 1974,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-breakheart-pass-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/Breakheart-Pass-Maclean-Fawcett-Crest-Books/31969449980/bd",
   "year": 1975,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::Circus": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-circus-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Circus-MacLean-Alistair-Doubleday/32541441287/bd",
   "year": 1975,
   "label": "Hardcover"
  }
 ],
 "Alistair MacLean::The Golden Gate": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-the-golden-gate-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Golden-Gate-Alistair-MacLean-Garden-City/32339787034/bd",
   "year": 1976,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-the-golden-gate-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/GOLDEN-GATE-MacLean-Alistair-Fawcett-Crest/7072833287/bd",
   "year": 1976,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::Seawitch": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-seawitch-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Seawitch-Alistair-MacLean-Doubleday-Garden-City/32509231365/bd",
   "year": 1977,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-seawitch-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/Seawitch-MacLean-Alistair-Fawcett-Crest-New/22877225169/bd",
   "year": 1977,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::Goodbye California": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-goodbye-california-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/GOODBYE-CALIFORNIA-MacLean-Alistair-Garden-City/68651694/bd",
   "year": 1978,
   "label": "Hardcover"
  }
 ],
 "Alistair MacLean::Athabasca": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-athabasca-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Athabasca-Alistair-MacLean-Doubleday/32228707468/bd",
   "year": 1980,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-athabasca-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/Athabasca-Alistair-Maclean-Fawcett/32086915038/bd",
   "year": 1982,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::River of Death": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-river-of-death-hardcover.jpg",
   "source": "https://www.abebooks.com/River-Death-Alistair-MacLean-Doubleday-Company/32559967404/bd",
   "year": 1982,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-river-of-death-paperback.jpg",
   "source": "https://www.abebooks.com/River-Death-MacLean-Alistair-Fawcett-Crest/22877226549/bd",
   "year": 1983,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::Partisans": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-partisans-hardcover.jpg",
   "source": "https://pictures.abebooks.com/inventory/1146918670.jpg",
   "year": 1983,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-partisans-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/Partisans-MacLean-Alistair-Fawcett-Crest-New/22877225762/bd",
   "year": 1984,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::Floodgate": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-floodgate-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Floodgate-Alistair-MacLean-Doubleday-Company/32578555810/bd",
   "year": 1984,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-floodgate-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/FLOODGATE-MacLean-Alistair-Fawcett-Crest-NY/31577941415/bd",
   "year": 1985,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::San Andreas": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-san-andreas-hardcover.jpg",
   "source": "https://www.abebooks.com/San-Andreas-MacLean-Alistair-Doubleday-Company/32496467176/bd",
   "year": 1984,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-san-andreas-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/San-Andreas-MacLean-Alistair-Fawcett-Crest/22877226512/bd",
   "year": 1986,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::The Lonely Sea": [
  {
   "format": "hardcover",
   "file": "alistair-maclean-the-lonely-sea-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Lonely-Sea-Collected-Short-Stories-MacLEAN/2163687641/bd",
   "year": 1986,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "alistair-maclean-the-lonely-sea-paperback.jpg",
   "source": "https://www.abebooks.com/Lonely-Sea-Alistair-MacLean-Fawcett-Crest/32579529222/bd",
   "year": 1987,
   "label": "Mass Market"
  }
 ],
 "Alistair MacLean::Santorini": [
  {
   "format": "paperback",
   "file": "alistair-maclean-santorini-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/SANTORINI-MacLean-Alistair-Fawcett-Crest-NY/5692452066/bd",
   "year": 1988,
   "label": "Mass Market"
  }
 ]
});
Object.assign(bookCovers,{"Richard Laymon::The Cellar":[{"file":"richard-laymon-the-cellar-paperback.jpg","format":"paperback","label":"Mass Market","year":1980,"source":"https://www.zianet.com/rsace/laymonbooks/thecellar.html","detail":"Warner Books · US · 1980"}],"Richard Laymon::Your Secret Admirer":[{"file":"richard-laymon-your-secret-admirer-paperback.jpg","format":"paperback","label":"Mass Market","year":1980,"source":"https://www.zianet.com/rsace/laymonbooks/yoursecretadmirer.html","detail":"Scholastic Book Services · US · 1980"}],"Richard Laymon::The Woods Are Dark":[{"file":"richard-laymon-the-woods-are-dark-paperback.jpg","format":"paperback","label":"Mass Market","year":1981,"source":"https://www.zianet.com/rsace/laymonbooks/thewoodsaredark.html","detail":"Warner Books · US · 1981"}],"Richard Laymon::Out Are the Lights":[{"file":"richard-laymon-out-are-the-lights-paperback.jpg","format":"paperback","label":"Mass Market","year":1982,"source":"https://www.zianet.com/rsace/laymonbooks/outarethelights.html","detail":"New English Library · UK · 1982"},{"file":"richard-laymon-out-are-the-lights-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1993,"source":"https://www.zianet.com/rsace/laymonbooks/outarethelights.html","detail":"Headline · UK · 1993"}],"Richard Laymon::Nightmare Lake":[{"file":"richard-laymon-nightmare-lake-paperback.jpg","format":"paperback","label":"Mass Market","year":1983,"source":"https://www.zianet.com/rsace/laymonbooks/nightmarelake.html","detail":"Dell · US · 1983"}],"Richard Laymon::The Lawmen":[{"file":"richard-laymon-the-lawmen-paperback.jpg","format":"paperback","label":"Mass Market","year":1983,"source":"https://www.zianet.com/rsace/laymonbooks/thelawmen.html","detail":"Dell · US · 1983"}],"Richard Laymon::Night Show":[{"file":"richard-laymon-night-show-paperback.jpg","format":"paperback","label":"Mass Market","year":1984,"source":"https://www.zianet.com/rsace/laymonbooks/nightshow.html","detail":"New English Library · UK · 1984"}],"Richard Laymon::A Stranger's Arms":[{"file":"richard-laymon-a-strangers-arms-paperback.jpg","format":"paperback","label":"Mass Market","year":1984,"source":"https://www.zianet.com/rsace/laymonbooks/astranger%27sarms.html","detail":"Blue Heron Press · US · 1984"}],"Richard Laymon::Beware":[{"file":"richard-laymon-beware-paperback.jpg","format":"paperback","label":"Mass Market","year":1985,"source":"https://www.zianet.com/rsace/laymonbooks/beware.html","detail":"New English Library · UK · 1985"},{"file":"richard-laymon-beware-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1992,"source":"https://www.zianet.com/rsace/laymonbooks/beware.html","detail":"Kinnell · UK · 1992"}],"Richard Laymon::Allhallow's Eve":[{"file":"richard-laymon-allhallows-eve-paperback.jpg","format":"paperback","label":"Mass Market","year":1986,"source":"https://richarddalbyslibrary.com/products/richard-laymon-allhallows-eve-new-english-library-1986-paperbacks?variant=43509231583455","detail":"New English Library · UK · 1986"},{"file":"richard-laymon-allhallows-eve-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1992,"source":"https://www.zianet.com/rsace/laymonbooks/allhallowseve.html","detail":"Kinnell · UK · 1992"}],"Richard Laymon::The Beast House":[{"file":"richard-laymon-the-beast-house-paperback.jpg","format":"paperback","label":"Mass Market","year":1986,"source":"https://www.zianet.com/rsace/laymonbooks/beasthouse.html","detail":"New English Library · UK · 1986"}],"Richard Laymon::Tread Softly":[{"file":"richard-laymon-tread-softly-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1987,"source":"https://www.zianet.com/rsace/laymonbooks/treadsoftly_darkmountain.html","detail":"W. H. Allen · UK · 1987"},{"file":"richard-laymon-tread-softly-paperback.jpg","format":"paperback","label":"Mass Market","year":1987,"source":"https://www.zianet.com/rsace/laymonbooks/treadsoftly_darkmountain.html","detail":"Tor · US · 1987"}],"Richard Laymon::Flesh":[{"file":"richard-laymon-flesh-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1987,"source":"https://www.zianet.com/rsace/laymonbooks/flesh.html","detail":"W. H. Allen · UK · 1987"},{"file":"richard-laymon-flesh-paperback.jpg","format":"paperback","label":"Mass Market","year":1988,"source":"https://www.zianet.com/rsace/laymonbooks/flesh.html","detail":"Tor · US · 1988"}],"Richard Laymon::Resurrection Dreams":[{"file":"richard-laymon-resurrection-dreams-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1988,"source":"https://www.zianet.com/rsace/laymonbooks/resurrectiondreams.html","detail":"W. H. Allen · UK · 1988"},{"file":"richard-laymon-resurrection-dreams-paperback.jpg","format":"paperback","label":"Mass Market","year":1989,"source":"https://www.zianet.com/rsace/laymonbooks/resurrectiondreams.html","detail":"Onyx · US · 1989"}],"Richard Laymon::Funland":[{"file":"richard-laymon-funland-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1989,"source":"https://www.zianet.com/rsace/laymonbooks/funland.html","detail":"W. H. Allen · UK · 1989"},{"file":"richard-laymon-funland-paperback.jpg","format":"paperback","label":"Mass Market","year":1990,"source":"https://www.zianet.com/rsace/laymonbooks/funland.html","detail":"Onyx · US · 1990"}],"Richard Laymon::The Stake":[{"file":"richard-laymon-the-stake-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1990,"source":"https://www.zianet.com/rsace/laymonbooks/thestake.html","detail":"Headline · UK · 1990"},{"file":"richard-laymon-the-stake-paperback.jpg","format":"paperback","label":"Mass Market","year":1995,"source":"https://www.zianet.com/rsace/laymonbooks/thestake.html","detail":"Zebra · US · 1995"}],"Richard Laymon::One Rainy Night":[{"file":"richard-laymon-one-rainy-night-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1991,"source":"https://www.zianet.com/rsace/laymonbooks/onerainynight.html","detail":"Headline · UK · 1991"},{"file":"richard-laymon-one-rainy-night-paperback.jpg","format":"paperback","label":"Mass Market","year":2000,"source":"https://www.zianet.com/rsace/laymonbooks/onerainynight.html","detail":"Leisure · US · 2000"}],"Richard Laymon::Darkness, Tell Us":[{"file":"richard-laymon-darkness-tell-us-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1991,"source":"https://www.zianet.com/rsace/laymonbooks/darknesstellsus.html","detail":"Headline · UK · 1991"}],"Richard Laymon::Alarums":[{"file":"richard-laymon-alarums-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1992,"source":"https://www.zianet.com/rsace/laymonbooks/alarums.html","detail":"Mark V. Ziesing · US · 1992 · Alarms"},{"file":"richard-laymon-alarums-paperback.jpg","format":"paperback","label":"Mass Market","year":1993,"source":"https://www.zianet.com/rsace/laymonbooks/alarums.html","detail":"Headline · UK · 1993"}],"Richard Laymon::Blood Games":[{"file":"richard-laymon-blood-games-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1992,"source":"https://www.zianet.com/rsace/laymonbooks/bloodgames.html","detail":"Headline · UK · 1992"},{"file":"richard-laymon-blood-games-paperback.jpg","format":"paperback","label":"Mass Market","year":1992,"source":"https://www.zianet.com/rsace/laymonbooks/bloodgames.html","detail":"Headline · UK · 1992"}],"Richard Laymon::Savage":[{"file":"richard-laymon-savage-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1993,"source":"https://www.zianet.com/rsace/laymonbooks/savage.html","detail":"Headline · UK · 1993"},{"file":"richard-laymon-savage-paperback.jpg","format":"paperback","label":"Paperback","year":1993,"source":"https://obnb.uk/p10085606-savage-from-whitechapel-to-the-wild-west-on-the-track-of-jack-the-ripper","detail":"Headline · UK · 1993 · ISBN 0747241201"}],"Richard Laymon::Endless Night":[{"file":"richard-laymon-endless-night-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1993,"source":"https://www.zianet.com/rsace/laymonbooks/endlessnight.html","detail":"Headline · UK · 1993"},{"file":"richard-laymon-endless-night-paperback.jpg","format":"paperback","label":"Paperback","year":1993,"source":"https://obnb.uk/p10085783-endless-night","detail":"Headline · UK · 1993 · ISBN 0747243670"}],"Richard Laymon::A Good, Secret Place":[{"file":"richard-laymon-a-good-secret-place-hardcover.jpg","format":"hardcover","label":"Limited Hardcover","year":1993,"source":"https://www.zianet.com/rsace/laymonbooks/agoodsecretplace.html","detail":"Deadline Press · US · 1993 · limited original"}],"Richard Laymon::In the Dark":[{"file":"richard-laymon-in-the-dark-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1994,"source":"https://www.zianet.com/rsace/laymonbooks/inthedark.html","detail":"Headline · UK · 1994"},{"file":"richard-laymon-in-the-dark-paperback.jpg","format":"paperback","label":"Mass Market","year":2001,"source":"https://www.zianet.com/rsace/laymonbooks/inthedark.html","detail":"Leisure · US · 2001"}],"Richard Laymon::Quake":[{"file":"richard-laymon-quake-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1995,"source":"https://www.zianet.com/rsace/laymonbooks/quake.html","detail":"Headline · UK · 1995"}],"Richard Laymon::Island":[{"file":"richard-laymon-island-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1995,"source":"https://www.zianet.com/rsace/laymonbooks/island.html","detail":"Headline · UK · 1995"},{"file":"richard-laymon-island-paperback.jpg","format":"paperback","label":"Paperback","year":1996,"source":"https://obnb.uk/p10086295-island","detail":"Headline · UK · 1996 · ISBN 0747250995"}],"Richard Laymon::Body Rides":[{"file":"richard-laymon-body-rides-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1996,"source":"https://www.zianet.com/rsace/laymonbooks/bodyrides.html","detail":"Headline · UK · 1996"},{"file":"richard-laymon-body-rides-paperback.jpg","format":"paperback","label":"Paperback","year":1996,"source":"https://obnb.uk/p10086296-body-rides","detail":"Headline · UK · 1996 · ISBN 0747251002"}],"Richard Laymon::Bite":[{"file":"richard-laymon-bite-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1996,"source":"https://www.zianet.com/rsace/laymonbooks/bite.html","detail":"Headline · UK · 1996"},{"file":"richard-laymon-bite-paperback.jpg","format":"paperback","label":"Mass Market","year":1999,"source":"https://www.zianet.com/rsace/laymonbooks/bite.html","detail":"Leisure · US · 1999"}],"Richard Laymon::After Midnight":[{"file":"richard-laymon-after-midnight-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1997,"source":"https://www.zianet.com/rsace/laymonbooks/aftermidnight.html","detail":"Headline · UK · 1997"},{"file":"richard-laymon-after-midnight-paperback.jpg","format":"paperback","label":"Paperback","year":1998,"source":"https://obnb.uk/p10086298-after-midnight","detail":"Headline · UK · 1998 · ISBN 0747251029"}],"Richard Laymon::Fiends":[{"file":"richard-laymon-fiends-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1997,"source":"https://www.zianet.com/rsace/laymonbooks/fiends.html","detail":"Headline · UK · 1997"},{"file":"richard-laymon-fiends-paperback.jpg","format":"paperback","label":"Trade","year":1997,"source":"https://www.zianet.com/rsace/laymonbooks/fiends.html","detail":"Headline · UK · 1997"}],"Richard Laymon::The Wilds":[{"file":"richard-laymon-the-wilds-hardcover.jpg","format":"hardcover","label":"Limited Hardcover","year":1998,"source":"https://www.zianet.com/rsace/laymonbooks/thewilds.html","detail":"Cemetery Dance · US · 1998 · limited original"}],"Richard Laymon::The Midnight Tour":[{"file":"richard-laymon-the-midnight-tour-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1998,"source":"https://www.zianet.com/rsace/laymonbooks/themidnighttour.html","detail":"Headline · UK · 1998"},{"file":"richard-laymon-the-midnight-tour-paperback.jpg","format":"paperback","label":"Paperback","year":1999,"source":"https://obnb.uk/p10086744-the-midnight-tour","detail":"Headline · UK · 1999 · ISBN 0747258279"}],"Richard Laymon::Cuts":[{"file":"richard-laymon-cuts-hardcover.jpg","format":"hardcover","label":"Limited Hardcover","year":1999,"source":"https://www.zianet.com/rsace/laymonbooks/cuts.html","detail":"Cemetery Dance · US · 1999 · limited original"}],"Richard Laymon::Among the Missing":[{"file":"richard-laymon-among-the-missing-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1999,"source":"https://www.zianet.com/rsace/laymonbooks/amongthemissing.html","detail":"Headline · UK · 1999"},{"file":"richard-laymon-among-the-missing-paperback.jpg","format":"paperback","label":"Mass Market","year":1999,"source":"https://www.zianet.com/rsace/laymonbooks/amongthemissing.html","detail":"Leisure · US · 1999"}],"Richard Laymon::Come Out Tonight":[{"file":"richard-laymon-come-out-tonight-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1999,"source":"https://www.zianet.com/rsace/laymonbooks/comeouttonight.html","detail":"Headline · UK · 1999"},{"file":"richard-laymon-come-out-tonight-paperback.jpg","format":"paperback","label":"Paperback","year":1999,"source":"https://obnb.uk/p10086745-come-out-tonight","detail":"Headline · UK · 1999 · ISBN 0747258287"}],"Richard Laymon::Once Upon a Halloween":[{"file":"richard-laymon-once-upon-a-halloween-hardcover.jpg","format":"hardcover","label":"Limited Hardcover","year":2000,"source":"https://www.zianet.com/rsace/laymonbooks/onceuponahalloween.html","detail":"Cemetery Dance · US · 2000 · limited original"}],"Richard Laymon::The Traveling Vampire Show":[{"file":"richard-laymon-the-traveling-vampire-show-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2000,"source":"https://www.zianet.com/rsace/laymonbooks/thetravelingvampireshow.html","detail":"Headline · UK · 2000"},{"file":"richard-laymon-the-traveling-vampire-show-paperback.jpg","format":"paperback","label":"Mass Market","year":2001,"source":"https://www.zianet.com/rsace/laymonbooks/thetravelingvampireshow.html","detail":"Leisure · US · 2001"}],"Richard Laymon::Dreadful Tales":[{"file":"richard-laymon-dreadful-tales-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2000,"source":"https://www.zianet.com/rsace/laymonbooks/dreadfultales.html","detail":"Headline · UK · 2000"},{"file":"richard-laymon-dreadful-tales-paperback.jpg","format":"paperback","label":"Trade","year":2001,"source":"https://www.zianet.com/rsace/laymonbooks/dreadfultales.html","detail":"Headline · UK · 2001"}],"Richard Laymon::Friday Night in Beast House":[{"file":"richard-laymon-friday-night-in-beast-house-hardcover.jpg","format":"hardcover","label":"Limited Hardcover","year":2001,"source":"https://www.zianet.com/rsace/laymonbooks/fnibh.html","detail":"Cemetery Dance · US · 2001 · limited original"}],"Richard Laymon::Night in the Lonesome October":[{"file":"richard-laymon-night-in-the-lonesome-october-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2001,"source":"https://www.zianet.com/rsace/laymonbooks/nightinthelonesomeoctober.html","detail":"Headline · UK · 2001"},{"file":"richard-laymon-night-in-the-lonesome-october-paperback.jpg","format":"paperback","label":"Paperback","year":2001,"source":"https://obnb.uk/p10086747-night-in-the-lonesome-october","detail":"Headline · UK · 2001 · ISBN 0747258309"}],"Richard Laymon::The Halloween Mouse":[{"file":"richard-laymon-the-halloween-mouse-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2001,"source":"https://www.zianet.com/rsace/laymonbooks/thehalloweenmouse.html","detail":"Cemetery Dance · US · 2001"}],"Richard Laymon::Triage":[{"file":"richard-laymon-triage-hardcover.jpg","format":"hardcover","label":"Limited Hardcover","year":2001,"source":"https://www.zianet.com/rsace/laymonbooks/triage.html","detail":"Cemetery Dance · US · 2001 · limited original"}],"Richard Laymon::No Sanctuary":[{"file":"richard-laymon-no-sanctuary-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2001,"source":"https://www.zianet.com/rsace/laymonbooks/nosanctuary.html","detail":"Headline · UK · 2001"},{"file":"richard-laymon-no-sanctuary-paperback.jpg","format":"paperback","label":"Paperback","year":2001,"source":"https://obnb.uk/a00165009-richard-laymon","detail":"Headline · UK · 2001 · ISBN 0747267308"}],"Richard Laymon::Amara":[{"file":"richard-laymon-amara-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2003,"source":"https://www.zianet.com/rsace/laymonbooks/amara_towakethedead.html","detail":"Headline · UK · 2003"},{"file":"richard-laymon-amara-paperback.jpg","format":"paperback","label":"Mass Market","year":2004,"source":"https://www.zianet.com/rsace/laymonbooks/amara_towakethedead.html","detail":"Leisure · US · 2004 · To Wake the Dead"}],"Richard Laymon::Midnight's Lair":[{"file":"richard-laymon-midnights-lair-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1988,"source":"https://en.wikipedia.org/wiki/Midnight%27s_Lair","detail":"W. H. Allen · UK · 1988"},{"file":"richard-laymon-midnights-lair-paperback.jpg","format":"paperback","label":"Paperback","year":1992,"source":"https://obnb.uk/p10085447-midnights-lair","detail":"Headline · UK · 1992 · ISBN 0747238960"}],"Richard Laymon::Madman Stan and Other Stories":[{"file":"richard-laymon-madman-stan-and-other-stories-hardcover.jpg","format":"hardcover","label":"Limited Hardcover","year":2004,"source":"https://www.cemeterydance.com/madman-stan-and-other-stories.html","detail":"Cemetery Dance · US · 2004 · limited original"}],"Richard Laymon::The Glory Bus":[{"file":"richard-laymon-the-glory-bus-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2005,"source":"https://www.abebooks.com/first-edition/GLORY-BUS-UK-FIRST-EDITION-HARDCOVER/31368599157/bd","detail":"Headline · UK · 2005"},{"file":"richard-laymon-the-glory-bus-paperback.jpg","format":"paperback","label":"Paperback","year":2005,"source":"https://academy.hachettelearning.com/titles/richard-laymon/the-glory-bus/9780747267331/","detail":"Headline · UK · 2005 · ISBN 0747267332"}],"Richard Laymon::The Lake":[{"file":"richard-laymon-the-lake-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2004,"source":"https://www.publishersweekly.com/9780843954500","detail":"Leisure · US · 2004"},{"file":"richard-laymon-the-lake-paperback.jpg","format":"paperback","label":"Paperback","year":2004,"source":"https://obnb.uk/a00165009-richard-laymon","detail":"Headline · UK · 2004 · ISBN 0747267324"}]});

// Richard Matheson — researched first-edition covers
Object.assign(bookCovers, {
"Richard Matheson::I Am Legend": [{"file":"richard-matheson-i-am-legend-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1970,"source":"https://pictures.abebooks.com/isbn/9780802755247-us.jpg","detail":"Walker and Company · $4.95 · Jack Gaughan jacket"},{"file":"richard-matheson-i-am-legend-paperback.jpg","format":"paperback","label":"Paperback","year":1954,"source":"https://en.wikipedia.org/wiki/File:IAmLegend25028.jpg","detail":"Gold Medal 417 · 25c · Stanley Meltzoff cover"}],
"Richard Matheson::Hell House": [{"file":"richard-matheson-hell-house-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1971,"source":"https://pictures.abebooks.com/isbn/9780670365852-us.jpg","detail":"The Viking Press · $6.50 · Paula Silver jacket"},{"file":"richard-matheson-hell-house-paperback.jpg","format":"paperback","label":"Paperback","year":1972,"source":"https://pictures.abebooks.com/isbn/9780553072778-us.jpg","detail":"Bantam N7277 · 95c"}],
"Richard Matheson::Bid Time Return": [{"file":"richard-matheson-bid-time-return-paperback.jpg","format":"paperback","label":"Paperback","year":1976,"source":"https://pictures.abebooks.com/isbn/9780345248107-us.jpg","detail":"Ballantine · $1.75 · original title"}],
"Richard Matheson::What Dreams May Come": [{"file":"richard-matheson-what-dreams-may-come-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1978,"source":"https://pictures.abebooks.com/isbn/9780399121487-us.jpg","detail":"G. P. Putnam's Sons · $8.95"},{"file":"richard-matheson-what-dreams-may-come-paperback.jpg","format":"paperback","label":"Paperback","year":1979,"source":"https://pictures.abebooks.com/isbn/9780425042021-us.jpg","detail":"Berkley 04202 · $2.25"}],
"Richard Matheson::Earthbound": [{"file":"richard-matheson-earthbound-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1994,"source":"https://pictures.abebooks.com/isbn/9780312857127-us.jpg","detail":"Tor · $19.95 · Darrell K. Sweet cover · complete text"},{"file":"richard-matheson-earthbound-paperback.jpg","format":"paperback","label":"Paperback","year":1982,"source":"https://pictures.abebooks.com/isbn/9780867211443-us.jpg","detail":"Playboy Paperbacks · $2.50 · as Logan Swanson"}],
"Richard Matheson::Journal of the Gun Years": [{"file":"richard-matheson-journal-of-the-gun-years-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1991,"source":"https://pictures.abebooks.com/isbn/9780871316899-us.jpg","detail":"M. Evans · $16.95 · Bob Silverman cover"},{"file":"richard-matheson-journal-of-the-gun-years-paperback.jpg","format":"paperback","label":"Paperback","year":1992,"source":"https://pictures.abebooks.com/isbn/9780425132074-us.jpg","detail":"Berkley · $4.50"}],
"Richard Matheson::The Gun Fight": [{"file":"richard-matheson-the-gun-fight-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1993,"source":"https://pictures.abebooks.com/isbn/9780871317261-us.jpg","detail":"M. Evans · $16.95 · Bob Silverman cover"},{"file":"richard-matheson-the-gun-fight-paperback.jpg","format":"paperback","label":"Paperback","year":1993,"source":"https://pictures.abebooks.com/isbn/9780425139011-us.jpg","detail":"Berkley · $4.99 · titled The Gunfight"}],
"Richard Matheson::7 Steps to Midnight": [{"file":"richard-matheson-7-steps-to-midnight-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1993,"source":"https://pictures.abebooks.com/isbn/9780312854096-us.jpg","detail":"Forge · Joe Curcio cover"},{"file":"richard-matheson-7-steps-to-midnight-paperback.jpg","format":"paperback","label":"Paperback","year":1995,"source":"https://pictures.abebooks.com/isbn/9780812550573-us.jpg","detail":"Tor · first mass market edition"}],
"Richard Matheson::Shadow on the Sun": [{"file":"richard-matheson-shadow-on-the-sun-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1994,"source":"https://pictures.abebooks.com/isbn/9780871317650-us.jpg","detail":"M. Evans · Bob Silverman cover"},{"file":"richard-matheson-shadow-on-the-sun-paperback.jpg","format":"paperback","label":"Paperback","year":1994,"source":"https://pictures.abebooks.com/isbn/9780425144619-us.jpg","detail":"Berkley"}],
"Richard Matheson::Now You See It...": [{"file":"richard-matheson-now-you-see-it-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1995,"source":"https://pictures.abebooks.com/isbn/9780312857134-us.jpg","detail":"Tor · $19.95 · Roger Loveless cover"},{"file":"richard-matheson-now-you-see-it-paperback.jpg","format":"paperback","label":"Paperback","year":1996,"source":"https://pictures.abebooks.com/isbn/9780812548112-us.jpg","detail":"Tor · first mass market edition"}],
"Richard Matheson::The Memoirs of Wild Bill Hickok": [{"file":"richard-matheson-the-memoirs-of-wild-bill-hickok-paperback.jpg","format":"paperback","label":"Paperback","year":1996,"source":"https://pictures.abebooks.com/isbn/9780515117806-us.jpg","detail":"Jove · paperback original"}],
"Richard Matheson::Hunger and Thirst": [{"file":"richard-matheson-hunger-and-thirst-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2000,"source":"https://pictures.abebooks.com/isbn/9781887368339-us.jpg","detail":"Gauntlet Press · Harry O. Morris jacket"}],
"Richard Matheson::Camp Pleasant": [{"file":"richard-matheson-camp-pleasant-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2001,"source":"https://pictures.abebooks.com/isbn/9781587670145-us.jpg","detail":"Cemetery Dance / G&G Books · Harry O. Morris cover"}],
"Richard Matheson::Hunted Past Reason": [{"file":"richard-matheson-hunted-past-reason-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2002,"source":"https://pictures.abebooks.com/isbn/9780765302717-us.jpg","detail":"Tor · $24.95 · Gregory Manchess cover"},{"file":"richard-matheson-hunted-past-reason-paperback.jpg","format":"paperback","label":"Paperback","year":2003,"source":"https://pictures.abebooks.com/isbn/9780765345080-us.jpg","detail":"Forge · first mass market printing"}],
"Richard Matheson::Abu and the 7 Marvels": [{"file":"richard-matheson-abu-and-the-7-marvels-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2002,"source":"https://pictures.abebooks.com/isbn/9781887368490-us.jpg","detail":"Gauntlet (Edge Books) · $21.95 · William Stout illustrations"}],
"Richard Matheson::Come Fygures, Come Shadowes": [{"file":"richard-matheson-come-fygures-come-shadowes-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2003,"source":"https://pictures.abebooks.com/isbn/9781887368605-us.jpg","detail":"Gauntlet Press · Michael Bayouth cover"}],
"Richard Matheson::Woman": [{"file":"richard-matheson-woman-paperback.jpg","format":"paperback","label":"Paperback","year":2005,"source":"https://pictures.abebooks.com/isbn/9781887368759-us.jpg","detail":"Gauntlet trade paperback · $12.95 · Harry O. Morris cover · no mass market exists"}],
"Richard Matheson::The Link": [{"file":"richard-matheson-the-link-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2006,"source":"https://pictures.abebooks.com/isbn/9781887368834-us.jpg","detail":"Gauntlet Press · Harry O. Morris cover"}],
"Richard Matheson::Other Kingdoms": [{"file":"richard-matheson-other-kingdoms-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2011,"source":"https://pictures.abebooks.com/isbn/9780765327680-us.jpg","detail":"Tor · $24.99"},{"file":"richard-matheson-other-kingdoms-paperback.jpg","format":"paperback","label":"Paperback","year":2012,"source":"https://pictures.abebooks.com/isbn/9780765327697-us.jpg","detail":"Tor trade paperback · $14.99 · no mass market exists"}],
"Richard Matheson::Richard Matheson: Collected Stories": [{"file":"richard-matheson-richard-matheson-collected-stories-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1989,"source":"https://pictures.abebooks.com/isbn/9780910489102-us.jpg","detail":"Dream/Press · limited binding shown · issued without a dust jacket"}],
"Richard Matheson::By the Gun": [{"file":"richard-matheson-by-the-gun-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1993,"source":"https://pictures.abebooks.com/isbn/9780871317476-us.jpg","detail":"M. Evans · An Evans Western"},{"file":"richard-matheson-by-the-gun-paperback.jpg","format":"paperback","label":"Paperback","year":1994,"source":"https://pictures.abebooks.com/isbn/9780425140994-us.jpg","detail":"Berkley · first time in paperback"}],
"Richard Matheson::Nightmare at 20,000 Feet": [{"file":"richard-matheson-nightmare-at-20000-feet-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2002,"source":"https://pictures.abebooks.com/isbn/9780765304117-us.jpg","detail":"Tor · Gregory Manchess cover"},{"file":"richard-matheson-nightmare-at-20000-feet-paperback.jpg","format":"paperback","label":"Paperback","year":2002,"source":"https://pictures.abebooks.com/isbn/9780312878276-us.jpg","detail":"Tor trade paperback · simultaneous issue · no mass market exists"}],
"Richard Matheson::Duel: Terror Stories by Richard Matheson": [{"file":"richard-matheson-duel-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2003,"source":"https://pictures.abebooks.com/isbn/9780765306951-us.jpg","detail":"Tor · $27.95"},{"file":"richard-matheson-duel-paperback.jpg","format":"paperback","label":"Paperback","year":2017,"source":"https://pictures.abebooks.com/isbn/9780765399939-us.jpg","detail":"Tor · first mass market paperback"}],
"Richard Matheson::Off Beat: Uncollected Stories": [{"file":"richard-matheson-off-beat-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2002,"source":"https://pictures.abebooks.com/isbn/9781931081580-us.jpg","detail":"Subterranean Press · signed limited · Gail Cross cover"},{"file":"richard-matheson-off-beat-paperback.jpg","format":"paperback","label":"Paperback","year":2017,"source":"https://pictures.abebooks.com/isbn/9781943910649-us.jpg","detail":"Valancourt trade paperback · as Offbeat · no mass market exists"}],
"Richard Matheson::Darker Places": [{"file":"richard-matheson-darker-places-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2004,"source":"https://pictures.abebooks.com/isbn/9781887368612-us.jpg","detail":"Gauntlet Press · signed limited · Harry O. Morris cover"}],
"Richard Matheson::Matheson Uncollected: Volume One": [{"file":"richard-matheson-matheson-uncollected-volume-one-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2008,"source":"https://pictures.abebooks.com/isbn/9781887368971-us.jpg","detail":"Gauntlet Press · signed numbered · Harry O. Morris cover"}],
"Richard Matheson::Matheson Uncollected: Volume Two": [{"file":"richard-matheson-matheson-uncollected-volume-two-hardcover.jpg","format":"hardcover","label":"Hardcover","year":2010,"source":"https://pictures.abebooks.com/isbn/9781934267172-us.jpg","detail":"Gauntlet Press · signed numbered · Harry O. Morris cover"}],
"Richard Matheson::Button, Button: Uncanny Stories": [{"file":"richard-matheson-button-button-paperback.jpg","format":"paperback","label":"Paperback","year":2009,"source":"https://pictures.abebooks.com/isbn/9780765361431-us.jpg","detail":"Tor mass market · as The Box"}],
"Richard Matheson::Backteria and Other Improbable Tales": [{"file":"richard-matheson-backteria-paperback.jpg","format":"paperback","label":"Paperback","year":2013,"source":"https://pictures.abebooks.com/isbn/9781934267363-us.jpg","detail":"Gauntlet trade paperback · first print edition · Harry O. Morris cover"}],
"Richard Matheson::Steel and Other Stories": [{"file":"richard-matheson-steel-paperback.jpg","format":"paperback","label":"Paperback","year":2011,"source":"https://pictures.abebooks.com/isbn/9780765367617-us.jpg","detail":"Tor mass market · first edition, October 2011"}],
"Richard Matheson::The Best of Richard Matheson": [{"file":"richard-matheson-the-best-of-richard-matheson-paperback.jpg","format":"paperback","label":"Paperback","year":2017,"source":"https://pictures.abebooks.com/isbn/9780143130178-us.jpg","detail":"Penguin Classics trade paperback · Daniel Danger cover · no mass market exists"}],
"Richard Matheson::The Shrinking Man": [{"file":"richard-matheson-the-shrinking-man-hardcover.jpg","format":"hardcover","label":"Hardcover","year":1979,"source":"https://pictures.abebooks.com/isbn/9780839825470-us.jpg","detail":"Gregg Press · binding · issued without a dust jacket"}]
});

Object.assign(bookCovers, {
 "Robert McCammon::Baal": [
  {
   "format": "paperback",
   "file": "robert-mccammon-baal-paperback.jpg",
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?625",
   "year": 1978,
   "label": "Mass Market"
  },
  {
   "format": "hardcover",
   "file": "robert-mccammon-baal-hardcover.jpg",
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?625",
   "year": 2011,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::Bethany's Sin": [
  {
   "format": "paperback",
   "file": "robert-mccammon-bethanys-sin-paperback.jpg",
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?624",
   "year": 1980,
   "label": "Mass Market"
  }
 ],
 "Robert McCammon::The Night Boat": [
  {
   "format": "paperback",
   "file": "robert-mccammon-the-night-boat-paperback.jpg",
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?621",
   "year": 1980,
   "label": "Mass Market"
  }
 ],
 "Robert McCammon::They Thirst": [
  {
   "format": "paperback",
   "file": "robert-mccammon-they-thirst-paperback.jpg",
   "source": "https://en.wikipedia.org/wiki/They_Thirst",
   "year": 1981,
   "label": "Mass Market"
  },
  {
   "format": "hardcover",
   "file": "robert-mccammon-they-thirst-hardcover.jpg",
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?620",
   "year": 1991,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::Mystery Walk": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-mystery-walk-hardcover.jpg",
   "source": "https://en.wikipedia.org/wiki/Mystery_Walk_(novel)",
   "year": 1983,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "robert-mccammon-mystery-walk-paperback.jpg",
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?622",
   "year": 1984,
   "label": "Mass Market"
  }
 ],
 "Robert McCammon::Usher's Passing": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-ushers-passing-hardcover.jpg",
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?619",
   "year": 1984,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::Stinger": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-stinger-hardcover.jpg",
   "source": "https://books.google.com/books?vid=ISBN9781596064911",
   "year": 2015,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::The Wolf's Hour": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-the-wolfs-hour-hardcover.jpg",
   "source": "https://www.publishersweekly.com/9781596063150",
   "year": 2010,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::Blue World": [
  {
   "format": "paperback",
   "file": "robert-mccammon-blue-world-paperback.jpg",
   "source": "https://books.google.com/books?vid=ISBN9780671695187",
   "year": 1990,
   "label": "Mass Market"
  }
 ],
 "Robert McCammon::Mine": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-mine-hardcover.jpg",
   "source": "https://en.wikipedia.org/wiki/Mine_(novel)",
   "year": 1990,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "robert-mccammon-mine-paperback.jpg",
   "source": "https://locusmag.com/index/b311.htm",
   "year": 1991,
   "label": "Mass Market"
  }
 ],
 "Robert McCammon::Gone South": [
  {
   "format": "paperback",
   "file": "robert-mccammon-gone-south-paperback.jpg",
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?623",
   "year": 1993,
   "label": "Mass Market"
  }
 ],
 "Robert McCammon::Speaks the Nightbird": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-speaks-the-nightbird-hardcover.jpg",
   "source": "https://www.Publishersweekly.com/9781880216620",
   "year": 2002,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::The Queen of Bedlam": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-the-queen-of-bedlam-hardcover.jpg",
   "source": "https://www.publishersweekly.com/9781416551119",
   "year": 2007,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::Mister Slaughter": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-mister-slaughter-hardcover.jpg",
   "source": "https://cdn11.bigcommerce.com/s-65f8qukrjx/images/stencil/500x659/products/6487/7706/1mister_slaughter_1__48016.1687451121.jpg",
   "year": 2010,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::The Five": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-the-five-hardcover.jpg",
   "source": "https://cdn11.bigcommerce.com/s-65f8qukrjx/images/stencil/500x659/products/6496/17131/McCammon_The_Five_cover__67471.1687451116.jpg",
   "year": 2011,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::The Hunter from the Woods": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-the-hunter-from-the-woods-hardcover.jpg",
   "source": "https://cdn11.bigcommerce.com/s-65f8qukrjx/images/stencil/500x659/products/6481/17125/McCammon_The_Hunter_from_the_Woods_cover__26650.1687451117.jpg",
   "year": 2011,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::The Providence Rider": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-the-providence-rider-hardcover.jpg",
   "source": "https://cdn11.bigcommerce.com/s-65f8qukrjx/images/stencil/500x659/products/6489/17128/McCammon_The_Providence_Rider_cover__20862.1687451124.jpg",
   "year": 2012,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::I Travel by Night": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-i-travel-by-night-hardcover.jpg",
   "source": "https://cdn11.bigcommerce.com/s-65f8qukrjx/images/stencil/500x659/products/6482/17127/McCammon_I_Travel_by_Night_cover__32635.1687451118.jpg",
   "year": 2013,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::The River of Souls": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-the-river-of-souls-hardcover.jpg",
   "source": "https://cdn11.bigcommerce.com/s-65f8qukrjx/images/stencil/500x659/products/6491/7712/the_river_of_souls_by_robert_mccammon_3__89278.1687451112.jpg",
   "year": 2014,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::The Border": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-the-border-hardcover.jpg",
   "source": "https://cdn11.bigcommerce.com/s-65f8qukrjx/images/stencil/500x659/products/6495/17130/McCammon_The_Border_cover__96818.1687451115.jpg",
   "year": 2015,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::Freedom of the Mask": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-freedom-of-the-mask-hardcover.jpg",
   "source": "https://cdn11.bigcommerce.com/s-65f8qukrjx/images/stencil/500x659/products/6479/7696/freedom_of_the_mask_design_500_739__46822.1687451115.jpg",
   "year": 2016,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::I Travel by Night 2: Last Train from Perdition": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-i-travel-by-night-2-last-train-from-perdition-hardcover.jpg",
   "source": "https://cdn11.bigcommerce.com/s-65f8qukrjx/images/stencil/500x659/products/6483/7700/last_train_from_perdition_by_robert_mccammon__83736.1687451119.jpg",
   "year": 2016,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::The Listener": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-the-listener-hardcover.jpg",
   "source": "https://www.cemeterydance.com/mm5/graphics/00000001/mccammon03THC.jpg",
   "year": 2018,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::Cardinal Black": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-cardinal-black-hardcover.jpg",
   "source": "https://www.cemeterydance.com/mm5/graphics/00000001/mccammon04.jpg",
   "year": 2019,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::A Little Amber Book of Wicked Shots": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-a-little-amber-book-of-wicked-shots-hardcover.jpg",
   "source": "https://www.robertmccammon.com/wordpress/wp-content/uploads/2020/04/Little-Amber-Book.png",
   "year": 2020,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::The King of Shadows": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-the-king-of-shadows-hardcover.jpg",
   "source": "https://www.robertmccammon.com/images/king_15_hc.jpg",
   "year": 2022,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::Seven Shades of Evil": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-seven-shades-of-evil-hardcover.jpg",
   "source": "https://www.robertmccammon.com/images/seven_10_hc.jpg",
   "year": 2023,
   "label": "Hardcover"
  }
 ],
 "Robert McCammon::Leviathan": [
  {
   "format": "hardcover",
   "file": "robert-mccammon-leviathan-hardcover.jpg",
   "source": "https://www.robertmccammon.com/images/leviathan_10_hc.jpg",
   "year": 2024,
   "label": "Hardcover"
  }
 ]
});

// McCammon paperback additions (merged with the hardcover entries above)
bookCovers["Robert McCammon::Speaks the Nightbird"].push({"format": "paperback", "file": "robert-mccammon-speaks-the-nightbird-paperback.jpg", "source": "https://www.thriftbooks.com/w/speaks-the-nightbird-v2-evil-unveiled-matthew-corbett-12_robert-mccammon/259694/", "year": 2003, "label": "Mass Market"});
bookCovers["Robert McCammon::The Five"].push({"format": "paperback", "file": "robert-mccammon-the-five-paperback.jpg", "source": "https://images.macmillan.com/folio-assets/macmillan_us_frontbookcovers_1000H/9780765370266.jpg", "year": 2013, "label": "Mass Market"});
Object.assign(bookCovers, {
 "Robert Bloch::The Scarf": [
  {
   "format": "hardcover",
   "file": "robert-bloch-the-scarf-hardcover.jpg",
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=210&orderBy=author&recordsLength=25&p=7",
   "year": 1947,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "robert-bloch-the-scarf-paperback.jpg",
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=219&orderBy=author&recordsLength=25&p=3",
   "year": 1948,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Spiderweb": [
  {
   "format": "paperback",
   "file": "robert-bloch-spiderweb-paperback.jpg",
   "source": "https://people.uncw.edu/smithms/D-mystery.html",
   "year": 1954,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::The Kidnaper": [
  {
   "format": "paperback",
   "file": "robert-bloch-the-kidnaper-paperback.jpg",
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=219&orderBy=author&recordsLength=25&p=3",
   "year": 1954,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::The Will to Kill": [
  {
   "format": "paperback",
   "file": "robert-bloch-the-will-to-kill-paperback.jpg",
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=219&orderBy=author&recordsLength=25&p=3",
   "year": 1954,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Psycho": [
  {
   "format": "hardcover",
   "file": "robert-bloch-psycho-hardcover.jpg",
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=233&orderBy=author&recordsLength=25&p=5",
   "year": 1959,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::The Dead Beat": [
  {
   "format": "hardcover",
   "file": "robert-bloch-the-dead-beat-hardcover.jpg",
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=214&orderBy=author&recordsLength=25&p=8",
   "year": 1960,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Firebug": [
  {
   "format": "paperback",
   "file": "robert-bloch-firebug-paperback.jpg",
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=214&orderBy=author&recordsLength=25&p=8",
   "year": 1961,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Terror": [
  {
   "format": "paperback",
   "file": "robert-bloch-terror-paperback.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1962,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::The Couch": [
  {
   "format": "paperback",
   "file": "robert-bloch-the-couch-paperback.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1962,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::The Star Stalker": [
  {
   "format": "paperback",
   "file": "robert-bloch-the-star-stalker-paperback.jpg",
   "source": "https://www.blindhorsebooks.com/searchResults.php?action=browse&category_id=526&orderBy=author&recordsLength=25&view=list&p=5",
   "year": 1968,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::The Todd Dossier": [
  {
   "format": "hardcover",
   "file": "robert-bloch-the-todd-dossier-hardcover.jpg",
   "source": "https://www.robertbloch.net/the-todd-dossier.html",
   "year": 1969,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::It's All in Your Mind": [
  {
   "format": "paperback",
   "file": "robert-bloch-its-all-in-your-mind-paperback.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1971,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Sneak Preview": [
  {
   "format": "paperback",
   "file": "robert-bloch-sneak-preview-paperback.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1971,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Night-World": [
  {
   "format": "hardcover",
   "file": "robert-bloch-night-world-hardcover.jpg",
   "source": "https://www.robertbloch.net/night-world.html",
   "year": 1972,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::American Gothic": [
  {
   "format": "hardcover",
   "file": "robert-bloch-american-gothic-hardcover.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1974,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Strange Eons": [
  {
   "format": "hardcover",
   "file": "robert-bloch-strange-eons-hardcover.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1978,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Psycho II": [
  {
   "format": "hardcover",
   "file": "robert-bloch-psycho-ii-hardcover.jpg",
   "source": "https://www.robertbloch.net/psycho-ii.html",
   "year": 1982,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::The Night of the Ripper": [
  {
   "format": "hardcover",
   "file": "robert-bloch-the-night-of-the-ripper-hardcover.jpg",
   "source": "https://www.robertbloch.net/night-of-the-ripper.html",
   "year": 1984,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Lori": [
  {
   "format": "hardcover",
   "file": "robert-bloch-lori-hardcover.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1989,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Psycho House": [
  {
   "format": "hardcover",
   "file": "robert-bloch-psycho-house-hardcover.jpg",
   "source": "https://www.robertbloch.net/psycho-house.html",
   "year": 1990,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::The Jekyll Legacy": [
  {
   "format": "paperback",
   "file": "robert-bloch-the-jekyll-legacy-paperback.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1991,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Atoms and Evil": [
  {
   "format": "paperback",
   "file": "robert-bloch-atoms-and-evil-paperback.jpg",
   "source": "https://jwkbooks.cdn.bibliopolis.com/pictures/30310.jpg?width=1200&height=1600&fit=bounds&v=1681493500",
   "year": 1962,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Blood Runs Cold": [
  {
   "format": "hardcover",
   "file": "robert-bloch-blood-runs-cold-hardcover.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/blood-runs-cold-cover.png",
   "year": 1961,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Bogey Men": [
  {
   "format": "paperback",
   "file": "robert-bloch-bogey-men-paperback.jpg",
   "source": "https://www.dawtrina.com/books/covered/scans/b/bloch-bogeymen.jpg",
   "year": 1963,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Chamber of Horrors": [
  {
   "format": "paperback",
   "file": "robert-bloch-chamber-of-horrors-paperback.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/chamber-cover.png",
   "year": 1966,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Cold Chills": [
  {
   "format": "hardcover",
   "file": "robert-bloch-cold-chills-hardcover.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/cold-chills-cover.png",
   "year": 1977,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "robert-bloch-cold-chills-paperback.jpg",
   "source": "https://openlibrary.org/isbn/0843905425",
   "year": 1978,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Crimes and Punishments": [
  {
   "format": "hardcover",
   "file": "robert-bloch-crimes-and-punishments-hardcover.jpg",
   "source": "https://jwkbooks.cdn.bibliopolis.com/pictures/35117_2.jpg?width=1200&height=1600&fit=bounds&v=1681493500",
   "year": 2002,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Dragons and Nightmares": [
  {
   "format": "hardcover",
   "file": "robert-bloch-dragons-and-nightmares-hardcover.jpg",
   "source": "https://jwkbooks.cdn.bibliopolis.com/pictures/37176.jpg?width=1200&height=1600&fit=bounds&v=1681493500",
   "year": 1969,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Fear Today, Gone Tomorrow": [
  {
   "format": "paperback",
   "file": "robert-bloch-fear-today-gone-tomorrow-paperback.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/fear-today-cover.png",
   "year": 1971,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Fear and Trembling": [
  {
   "format": "paperback",
   "file": "robert-bloch-fear-and-trembling-paperback.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/fear-and-trembling-cover.png",
   "year": 1989,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Final Reckonings": [
  {
   "format": "hardcover",
   "file": "robert-bloch-final-reckonings-hardcover.jpg",
   "source": "https://archive.org/download/finalreckonings01bloc/__ia_thumb.jpg",
   "year": 1988,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Flowers from the Moon and Other Lunacies": [
  {
   "format": "hardcover",
   "file": "robert-bloch-flowers-from-the-moon-and-other-lunacies-hardcover.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/flowers-cover.png",
   "year": 1998,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Hell on Earth": [
  {
   "format": "hardcover",
   "file": "robert-bloch-hell-on-earth-hardcover.jpg",
   "source": "https://jwkbooks.cdn.bibliopolis.com/pictures/35117_1.jpg?width=1200&height=1600&fit=bounds&v=1681493500",
   "year": 2000,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Horror-7": [
  {
   "format": "paperback",
   "file": "robert-bloch-horror-7-paperback.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/horror-7-cover.png",
   "year": 1963,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::House of the Hatchet": [
  {
   "format": "paperback",
   "file": "robert-bloch-house-of-the-hatchet-paperback.jpg",
   "source": "https://openlibrary.org/isbn/058604373X",
   "year": 1976,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Ladies' Day / This Crowded Earth": [
  {
   "format": "paperback",
   "file": "robert-bloch-ladies-day-this-crowded-earth-paperback.jpg",
   "source": "https://people.uncw.edu/smithms/Belmont/B60-080.jpg",
   "year": 1968,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Last Rites": [
  {
   "format": "hardcover",
   "file": "robert-bloch-last-rites-hardcover.jpg",
   "source": "https://archive.org/download/bitterends0003bloc/__ia_thumb.jpg",
   "year": 1988,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Midnight Pleasures": [
  {
   "format": "hardcover",
   "file": "robert-bloch-midnight-pleasures-hardcover.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/midnight-pleasures-cover.png",
   "year": 1987,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "robert-bloch-midnight-pleasures-paperback.jpg",
   "source": "https://openlibrary.org/isbn/0812515757",
   "year": 1991,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::More Nightmares": [
  {
   "format": "paperback",
   "file": "robert-bloch-more-nightmares-paperback.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/more-nightmares-cover-2.png",
   "year": 1962,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Mysteries of the Worm": [
  {
   "format": "paperback",
   "file": "robert-bloch-mysteries-of-the-worm-paperback.jpg",
   "source": "https://openlibrary.org/isbn/0890838151",
   "year": 1981,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Nightmares": [
  {
   "format": "paperback",
   "file": "robert-bloch-nightmares-paperback.jpg",
   "source": "https://www.blackgate.com/wp-content/uploads/2013/12/Nightmares-Robert-Bloch.jpg",
   "year": 1961,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Out of the Mouths of Graves": [
  {
   "format": "hardcover",
   "file": "robert-bloch-out-of-the-mouths-of-graves-hardcover.jpg",
   "source": "https://openlibrary.org/isbn/0892960434",
   "year": 1979,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Pleasant Dreams—Nightmares": [
  {
   "format": "hardcover",
   "file": "robert-bloch-pleasant-dreams-nightmares-hardcover.jpg",
   "source": "https://jwkbooks.cdn.bibliopolis.com/pictures/33134.jpg?width=1200&height=1600&fit=bounds&v=1681493500",
   "year": 1960,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "robert-bloch-pleasant-dreams-nightmares-paperback.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/pleasant-1979.png",
   "year": 1979,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Sea Kissed": [
  {
   "format": "paperback",
   "file": "robert-bloch-sea-kissed-paperback.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/sea-kissed-cover.png",
   "year": 1945,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Skeleton in the Closet and Other Stories": [
  {
   "format": "hardcover",
   "file": "robert-bloch-skeleton-in-the-closet-and-other-stories-hardcover.jpg",
   "source": "https://openlibrary.org/isbn/9781596061224",
   "year": 2008,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::Such Stuff As Screams Are Made of": [
  {
   "format": "paperback",
   "file": "robert-bloch-such-stuff-as-screams-are-made-of-paperback.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/such-stuff-cover-2.png",
   "year": 1979,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Tales in a Jugular Vein": [
  {
   "format": "paperback",
   "file": "robert-bloch-tales-in-a-jugular-vein-paperback.jpg",
   "source": "https://jwkbooks.cdn.bibliopolis.com/pictures/18334.jpg?width=1200&height=1600&fit=bounds&v=1417034500",
   "year": 1965,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Terror in the Night and Other Stories": [
  {
   "format": "paperback",
   "file": "robert-bloch-terror-in-the-night-and-other-stories-paperback.jpg",
   "source": "https://jwkbooks.cdn.bibliopolis.com/pictures/7818_2.jpg?width=1200&height=1600&fit=bounds&v=1417034500",
   "year": 1958,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::The Best of Robert Bloch": [
  {
   "format": "paperback",
   "file": "robert-bloch-the-best-of-robert-bloch-paperback.jpg",
   "source": "https://openlibrary.org/isbn/034525757X",
   "year": 1977,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::The Devil with You!": [
  {
   "format": "hardcover",
   "file": "robert-bloch-the-devil-with-you-hardcover.jpg",
   "source": "https://jwkbooks.cdn.bibliopolis.com/pictures/35117.jpg?width=1200&height=1600&fit=bounds&v=1681493500",
   "year": 1999,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::The Fear Planet and Other Unusual Destinations": [
  {
   "format": "hardcover",
   "file": "robert-bloch-the-fear-planet-and-other-unusual-destinations-hardcover.jpg",
   "source": "https://openlibrary.org/isbn/9781596060050",
   "year": 2005,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::The King of Terrors": [
  {
   "format": "hardcover",
   "file": "robert-bloch-the-king-of-terrors-hardcover.jpg",
   "source": "https://openlibrary.org/isbn/0892960299",
   "year": 1977,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::The Living Demons": [
  {
   "format": "paperback",
   "file": "robert-bloch-the-living-demons-paperback.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/living-demons-cover.png",
   "year": 1967,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::The Opener of the Way": [
  {
   "format": "hardcover",
   "file": "robert-bloch-the-opener-of-the-way-hardcover.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/opener-of-the-way-cover.png",
   "year": 1945,
   "label": "Hardcover"
  }
 ],
 "Robert Bloch::The Skull of the Marquis de Sade": [
  {
   "format": "paperback",
   "file": "robert-bloch-the-skull-of-the-marquis-de-sade-paperback.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/skull.png",
   "year": 1965,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Twilight Zone: The Movie": [
  {
   "format": "paperback",
   "file": "robert-bloch-twilight-zone-the-movie-paperback.jpg",
   "source": "https://archive.org/download/twilightzonemovi0000bloc/__ia_thumb.jpg",
   "year": 1983,
   "label": "Mass Market"
  }
 ],
 "Robert Bloch::Yours Truly, Jack the Ripper": [
  {
   "format": "paperback",
   "file": "robert-bloch-yours-truly-jack-the-ripper-paperback.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/yours-1962.png",
   "year": 1962,
   "label": "Mass Market"
  }
 ]
});
Object.assign(bookCovers,{"Elmore Leonard::The Bounty Hunters": [{"format": "hardcover", "file": "elmore-leonard-the-bounty-hunters-hardcover.jpg", "source": "https://www.bonhams.com/auction/27971/lot/197/leonard-elmore-1925-2013-the-bounty-hunters-boston-houghton-mifflin-company-1954/", "year": 1953, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-the-bounty-hunters-paperback.jpg", "source": "https://www.yeoldbookworm.com/product/333038/The-Bounty-Hunters", "year": 1954, "label": "Mass Market"}], "Elmore Leonard::The Law at Randado": [{"format": "hardcover", "file": "elmore-leonard-the-law-at-randado-hardcover.jpg", "source": "https://www.bibliomania.ws/pages/books/95835/elmore-leonard/the-law-at-randado", "year": 1954, "label": "Hardcover"}], "Elmore Leonard::Escape from Five Shadows": [{"format": "hardcover", "file": "elmore-leonard-escape-from-five-shadows-hardcover.jpg", "source": "https://www.vialibri.net/years/books/97436628/1956-leonard-elmore-escape-from-five-shadows", "year": 1956, "label": "Hardcover"}], "Elmore Leonard::Last Stand at Saber River": [{"format": "paperback", "file": "elmore-leonard-last-stand-at-saber-river-paperback.jpg", "source": "https://www.backintimerarebooks.com/inquiry.php?record=6861&", "year": 1959, "label": "Mass Market"}], "Elmore Leonard::Hombre": [{"format": "paperback", "file": "elmore-leonard-hombre-paperback.jpg", "source": "https://en.wikipedia.org/wiki/Hombre_(novel)", "year": 1961, "label": "Mass Market"}, {"format": "hardcover", "file": "elmore-leonard-hombre-hardcover.jpg", "source": "https://www.picclickimg.com/JCMAAOSw0DBmkKN9/Elmore-Leonard-Hombre-1989-Firmado-Edici%C3%B3n-Limitada.webp", "year": 1989, "label": "Hardcover"}], "Elmore Leonard::The Big Bounce": [{"format": "hardcover", "file": "elmore-leonard-the-big-bounce-hardcover.jpg", "source": "https://www.rrauction.com/auctions/lot-detail/346613906610479-elmore-leonard-2-signed-books/", "year": 1989, "label": "Hardcover"}], "Elmore Leonard::The Moonshine War": [{"format": "hardcover", "file": "elmore-leonard-the-moonshine-war-hardcover.jpg", "source": "https://www.abebooks.com/book-search/title/moonshine/author/elmore-leonard/", "year": 1969, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-the-moonshine-war-paperback.jpg", "source": "https://www.existentialennui.com/2014/04/the-moonshine-war-by-elmore-leonard.html", "year": 1970, "label": "Mass Market"}], "Elmore Leonard::Valdez Is Coming": [{"format": "paperback", "file": "elmore-leonard-valdez-is-coming-paperback.jpg", "source": "https://www.existentialennui.com/2013/08/book-review-valdez-is-coming-by-elmore.html", "year": 1970, "label": "Mass Market"}], "Elmore Leonard::Fifty-Two Pickup": [{"format": "hardcover", "file": "elmore-leonard-fifty-two-pickup-hardcover.jpg", "source": "https://www.whohou.com/listing/e/315970158531", "year": 1974, "label": "Hardcover"}], "Elmore Leonard::Mr. Majestyk": [{"format": "paperback", "file": "elmore-leonard-mr-majestyk-paperback.jpg", "source": "https://www.juliensauctions.com/", "year": 1974, "label": "Mass Market"}], "Elmore Leonard::Swag": [{"format": "hardcover", "file": "elmore-leonard-swag-hardcover.jpg", "source": "https://thrillingdetective.com/2020/12/21/frank-ryans-10-golden-rules-for-successful-armed-robbery/", "year": 1976, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-swag-paperback.jpg", "source": "https://bookshopapocalypse.com/", "year": 1978, "label": "Mass Market"}], "Elmore Leonard::The Hunted": [{"format": "paperback", "file": "elmore-leonard-the-hunted-paperback.jpg", "source": "https://en.wikipedia.org/wiki/The_Hunted_(novel)", "year": 1977, "label": "Mass Market"}], "Elmore Leonard::Unknown Man No. 89": [{"format": "hardcover", "file": "elmore-leonard-unknown-man-no-89-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/Unknown_Man_No._89", "year": 1977, "label": "Hardcover"}], "Elmore Leonard::City Primeval": [{"format": "hardcover", "file": "elmore-leonard-city-primeval-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/City_Primeval", "year": 1980, "label": "Hardcover"}], "Elmore Leonard::Gold Coast": [{"format": "paperback", "file": "elmore-leonard-gold-coast-paperback.jpg", "source": "https://en.wikipedia.org/wiki/Gold_Coast_(novel)", "year": 1980, "label": "Mass Market"}], "Elmore Leonard::Split Images": [{"format": "hardcover", "file": "elmore-leonard-split-images-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/Split_Images", "year": 1981, "label": "Hardcover"}], "Elmore Leonard::LaBrava": [{"format": "hardcover", "file": "elmore-leonard-labrava-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/La_Brava_(novel)", "year": 1983, "label": "Hardcover"}], "Elmore Leonard::Stick": [{"format": "hardcover", "file": "elmore-leonard-stick-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/Stick_(novel)", "year": 1983, "label": "Hardcover"}], "Elmore Leonard::Glitz": [{"format": "hardcover", "file": "elmore-leonard-glitz-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/Glitz_(novel)", "year": 1985, "label": "Hardcover"}], "Elmore Leonard::Freaky Deaky": [{"format": "hardcover", "file": "elmore-leonard-freaky-deaky-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780877959755-us.jpg", "year": 1988, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-freaky-deaky-paperback.jpg", "source": "https://nationalbookswap.com/pbs/xl/96/0396/9780446350396.jpg", "year": 1989, "label": "Mass Market"}], "Elmore Leonard::Killshot": [{"format": "hardcover", "file": "elmore-leonard-killshot-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9781557100412-us.jpg", "year": 1989, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-killshot-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780446350419-us.jpg", "year": 1990, "label": "Mass Market"}], "Elmore Leonard::Get Shorty": [{"format": "hardcover", "file": "elmore-leonard-get-shorty-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780385301411-us.jpg", "year": 1990, "label": "Hardcover"}], "Elmore Leonard::Maximum Bob": [{"format": "hardcover", "file": "elmore-leonard-maximum-bob-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780385301428-us.jpg", "year": 1991, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-maximum-bob-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780440212188-us.jpg", "year": 1992, "label": "Mass Market"}], "Elmore Leonard::Rum Punch": [{"format": "hardcover", "file": "elmore-leonard-rum-punch-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780385301435-us.jpg", "year": 1992, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-rum-punch-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780440214151-us.jpg", "year": 1993, "label": "Mass Market"}], "Elmore Leonard::Pronto": [{"format": "hardcover", "file": "elmore-leonard-pronto-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780385308465-us.jpg", "year": 1993, "label": "Hardcover"}], "Elmore Leonard::Riding the Rap": [{"format": "hardcover", "file": "elmore-leonard-riding-the-rap-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780385308472-us.jpg", "year": 1995, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-riding-the-rap-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780440214410-us.jpg", "year": 1996, "label": "Mass Market"}], "Elmore Leonard::Out of Sight": [{"format": "hardcover", "file": "elmore-leonard-out-of-sight-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780385308489-us.jpg", "year": 1996, "label": "Hardcover"}], "Elmore Leonard::Cuba Libre": [{"format": "hardcover", "file": "elmore-leonard-cuba-libre-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780385323833-us.jpg", "year": 1998, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-cuba-libre-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780440225591-us.jpg", "year": 1999, "label": "Mass Market"}], "Elmore Leonard::The Tonto Woman and Other Western Stories": [{"format": "hardcover", "file": "elmore-leonard-the-tonto-woman-and-other-western-stories-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780385323864-us.jpg", "year": 1998, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-the-tonto-woman-and-other-western-stories-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780385323871-us.jpg", "year": 1998, "label": "Trade"}], "Elmore Leonard::Be Cool": [{"format": "hardcover", "file": "elmore-leonard-be-cool-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780385333917-us.jpg", "year": 1999, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-be-cool-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780440235057-us.jpg", "year": 2000, "label": "Mass Market"}], "Elmore Leonard::Pagan Babies": [{"format": "hardcover", "file": "elmore-leonard-pagan-babies-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780385333924-us.jpg", "year": 2000, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-pagan-babies-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780440235064-us.jpg", "year": 2001, "label": "Mass Market"}], "Elmore Leonard::Tishomingo Blues": [{"format": "hardcover", "file": "elmore-leonard-tishomingo-blues-hardcover.jpg", "source": "https://elmoreleonard.com/index.php?/TheCompleteWorks", "year": 2002, "label": "Hardcover"}], "Elmore Leonard::When the Women Come Out to Dance": [{"format": "hardcover", "file": "elmore-leonard-when-the-women-come-out-to-dance-hardcover.jpg", "source": "https://elmoreleonard.com/index.php?/TheCompleteWorks", "year": 2002, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-when-the-women-come-out-to-dance-paperback.jpg", "source": "https://bookwyrm.social/book/658157/editions", "year": 2004, "label": "Trade"}], "Elmore Leonard::A Coyote's in the House": [{"format": "hardcover", "file": "elmore-leonard-a-coyotes-in-the-house-hardcover.jpg", "source": "https://elmoreleonard.com/index.php?/TheCompleteWorks", "year": 2004, "label": "Hardcover"}], "Elmore Leonard::Mr. Paradise": [{"format": "paperback", "file": "elmore-leonard-mr-paradise-paperback.jpg", "source": "https://www.publishersweekly.com/9780060083953", "year": 2005, "label": "Mass Market"}], "Elmore Leonard::The Complete Western Stories of Elmore Leonard": [{"format": "hardcover", "file": "elmore-leonard-the-complete-western-stories-of-elmore-leonard-hardcover.jpg", "source": "https://elmoreleonard.com/index.php?/TheCompleteWorks", "year": 2004, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-the-complete-western-stories-of-elmore-leonard-paperback.jpg", "source": "https://www.thriftbooks.com/w/the-complete-western-stories-of-elmore-leonard_elmore-leonard/288009/?resultid=f5217cf4-882d-48d8-ae99-86e4e56d86e7", "year": 2007, "label": "Trade"}], "Elmore Leonard::The Hot Kid": [{"format": "hardcover", "file": "elmore-leonard-the-hot-kid-hardcover.jpg", "source": "https://upload.wikimedia.org/wikipedia/en/d/da/The_Hot_Kid.jpg", "year": 2005, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-the-hot-kid-paperback.jpg", "source": "https://mysteryfile.com/blog/index.php?s=mysteryfile&paged=314", "year": 2006, "label": "Mass Market"}], "Elmore Leonard::Up in Honey's Room": [{"format": "hardcover", "file": "elmore-leonard-up-in-honeys-room-hardcover.jpg", "source": "https://elmoreleonard.com/index.php?/TheCompleteWorks", "year": 2007, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-up-in-honeys-room-paperback.jpg", "source": "https://geeksofdoom.com/2008/05/08/book-review-up-in-honeys-room", "year": 2008, "label": "Mass Market"}], "Elmore Leonard::Comfort to the Enemy": [{"format": "hardcover", "file": "elmore-leonard-comfort-to-the-enemy-hardcover.jpg", "source": "https://elmoreleonard.com/index.php?/TheCompleteWorks", "year": 2009, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-comfort-to-the-enemy-paperback.jpg", "source": "https://www.elmoreleonard.com/index.php?/weblog/more/djibouti_djibouti_djibouti_djibouti", "year": 2010, "label": "Trade"}], "Elmore Leonard::Road Dogs": [{"format": "hardcover", "file": "elmore-leonard-road-dogs-hardcover.jpg", "source": "https://upload.wikimedia.org/wikipedia/en/e/e4/RoadDogsNovel.jpg", "year": 2009, "label": "Hardcover"}], "Elmore Leonard::Djibouti": [{"format": "hardcover", "file": "elmore-leonard-djibouti-hardcover.jpg", "source": "https://en.wikipedia.org/wiki/Djibouti_(novel)", "year": 2010, "label": "Hardcover"}], "Elmore Leonard::Raylan": [{"format": "hardcover", "file": "elmore-leonard-raylan-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780062119469-us.jpg", "year": 2012, "label": "Hardcover"}], "Elmore Leonard::Charlie Martz and Other Stories": [{"format": "hardcover", "file": "elmore-leonard-charlie-martz-and-other-stories-hardcover.jpg", "source": "https://www.kirkusreviews.com/book-reviews/elmore-leonard/charlie-martz-and-other-stories/?page=26", "year": 2015, "label": "Hardcover"}, {"format": "paperback", "file": "elmore-leonard-charlie-martz-and-other-stories-paperback.jpg", "source": "https://WWW.PUBLISHERSWEEKLY.COM/9780062364920", "year": 2016, "label": "Trade"}]});
Object.assign(bookCovers,{"Frederick Forsyth::The Day of the Jackal": [{"format": "paperback", "file": "frederick-forsyth-the-day-of-the-jackal-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553142808-us.jpg", "year": 1972, "label": "Mass Market"}], "Frederick Forsyth::The Odessa File": [{"format": "hardcover", "file": "frederick-forsyth-the-odessa-file-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780670520428-us.jpg", "year": 1972, "label": "Hardcover"}], "Frederick Forsyth::The Dogs of War": [{"format": "hardcover", "file": "frederick-forsyth-the-dogs-of-war-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780670277537-us.jpg", "year": 1974, "label": "Hardcover"}], "Frederick Forsyth::The Devil's Alternative": [{"format": "hardcover", "file": "frederick-forsyth-the-devils-alternative-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780670270811-us.jpg", "year": 1979, "label": "Hardcover"}, {"format": "paperback", "file": "frederick-forsyth-the-devils-alternative-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553138634-us.jpg", "year": 1981, "label": "Mass Market"}], "Frederick Forsyth::The Negotiator": [{"format": "hardcover", "file": "frederick-forsyth-the-negotiator-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780553053616-us.jpg", "year": 1989, "label": "Hardcover"}], "Frederick Forsyth::The Fist of God": [{"format": "paperback", "file": "frederick-forsyth-the-fist-of-god-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553572421-us.jpg", "year": 1995, "label": "Mass Market"}, {"format": "hardcover", "file": "frederick-forsyth-the-fist-of-god-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780553091267-us.jpg", "year": 1994, "label": "Hardcover"}], "Frederick Forsyth::Icon": [{"format": "paperback", "file": "frederick-forsyth-icon-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553574609-us.jpg", "year": 1997, "label": "Mass Market"}, {"format": "hardcover", "file": "frederick-forsyth-icon-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780553091281-us.jpg", "year": 1996, "label": "Hardcover"}], "Frederick Forsyth::The Phantom of Manhattan": [{"format": "paperback", "file": "frederick-forsyth-the-phantom-of-manhattan-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780312975852-us.jpg", "year": 2000, "label": "Mass Market"}, {"format": "hardcover", "file": "frederick-forsyth-the-phantom-of-manhattan-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780312246563-us.jpg", "year": 1999, "label": "Hardcover"}], "Frederick Forsyth::The Veteran": [{"format": "paperback", "file": "frederick-forsyth-the-veteran-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780312983420-us.jpg", "year": 2003, "label": "Mass Market"}], "Frederick Forsyth::Avenger": [{"format": "paperback", "file": "frederick-forsyth-avenger-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780312997229-us.jpg", "year": 2004, "label": "Mass Market"}, {"format": "hardcover", "file": "frederick-forsyth-avenger-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780312319519-us.jpg", "year": 2003, "label": "Hardcover"}], "Frederick Forsyth::The Afghan": [{"format": "paperback", "file": "frederick-forsyth-the-afghan-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451221834-us.jpg", "year": 2007, "label": "Mass Market"}, {"format": "hardcover", "file": "frederick-forsyth-the-afghan-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780399153945-us.jpg", "year": 2006, "label": "Hardcover"}], "Frederick Forsyth::The Cobra": [{"format": "paperback", "file": "frederick-forsyth-the-cobra-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451233561-us.jpg", "year": 2011, "label": "Mass Market"}, {"format": "hardcover", "file": "frederick-forsyth-the-cobra-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780399156809-us.jpg", "year": 2010, "label": "Hardcover"}], "Frederick Forsyth::The Kill List": [{"format": "paperback", "file": "frederick-forsyth-the-kill-list-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451467638-us.jpg", "year": 2014, "label": "Mass Market"}, {"format": "hardcover", "file": "frederick-forsyth-the-kill-list-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780399165276-us.jpg", "year": 2013, "label": "Hardcover"}], "Frederick Forsyth::The Fox": [{"format": "paperback", "file": "frederick-forsyth-the-fox-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780525538431-us.jpg", "year": 2019, "label": "Mass Market"}, {"format": "hardcover", "file": "frederick-forsyth-the-fox-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780525538424-us.jpg", "year": 2018, "label": "Hardcover"}]});

Object.assign(bookCovers,{
 "James Hadley Chase::No Orchids for Miss Blandish": [
  {
   "format": "hardcover",
   "file": "james-hadley-chase-no-orchids-for-miss-blandish-hardcover.jpg",
   "source": "https://www.abebooks.com/first-edition/Orchids-Miss-Blandish-CHASE-James-Hadley/30160926964/bd",
   "year": 1942,
   "label": "Hardcover"
  }
 ],
 "James Hadley Chase::You're Lonely When You're Dead": [
  {
   "format": "paperback",
   "file": "james-hadley-chase-youre-lonely-when-youre-dead-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/Lonely-when-dead-JAMES-HADLEY-CHASE/31577324034/bd",
   "year": 1951,
   "label": "Mass Market"
  }
 ],
 "James Hadley Chase::The Flesh of the Orchid": [
  {
   "format": "paperback",
   "file": "james-hadley-chase-the-flesh-of-the-orchid-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780671757175-us.jpg",
   "year": 1972,
   "label": "Mass Market"
  }
 ],
 "James Hadley Chase::The Double Shuffle": [
  {
   "format": "paperback",
   "file": "james-hadley-chase-the-double-shuffle-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780451011121-us.jpg",
   "year": 1954,
   "label": "Mass Market"
  }
 ],
 "James Hadley Chase::There's Always a Price Tag": [
  {
   "format": "paperback",
   "file": "james-hadley-chase-theres-always-a-price-tag-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780671757380-us.jpg",
   "year": 1973,
   "label": "Mass Market"
  }
 ],
 "James Hadley Chase::Come Easy, Go Easy": [
  {
   "format": "paperback",
   "file": "james-hadley-chase-come-easy-go-easy-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780671779276-us.jpg",
   "year": 1974,
   "label": "Mass Market"
  }
 ],
 "James Hadley Chase::Just Another Sucker": [
  {
   "format": "paperback",
   "file": "james-hadley-chase-just-another-sucker-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780671779344-us.jpg",
   "year": 1974,
   "label": "Mass Market"
  }
 ],
 "James Hadley Chase::Tell It to the Birds": [
  {
   "format": "paperback",
   "file": "james-hadley-chase-tell-it-to-the-birds-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780671777647-us.jpg",
   "year": 1974,
   "label": "Mass Market"
  }
 ],
 "James Hadley Chase::The Way the Cookie Crumbles": [
  {
   "format": "paperback",
   "file": "james-hadley-chase-the-way-the-cookie-crumbles-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780671779221-us.jpg",
   "year": 1974,
   "label": "Mass Market"
  }
 ],
 "James Hadley Chase::Cade": [
  {
   "format": "paperback",
   "file": "james-hadley-chase-cade-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780671757366-us.jpg",
   "year": 1973,
   "label": "Mass Market"
  }
 ],
 "James Hadley Chase::The Whiff of Money": [
  {
   "format": "paperback",
   "file": "james-hadley-chase-the-whiff-of-money-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780671757182-us.jpg",
   "year": 1972,
   "label": "Mass Market"
  }
 ],
 "James Hadley Chase::You Have Yourself a Deal": [
  {
   "format": "paperback",
   "file": "james-hadley-chase-you-have-yourself-a-deal-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780802730985-us.jpg",
   "year": 1984,
   "label": "Trade"
  }
 ]
});

Object.assign(bookCovers,{
 "Frederik Pohl::A Town Is Drowning": [
  {
   "file": "frederik-pohl-a-town-is-drowning-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1955,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?287029"
  },
  {
   "file": "frederik-pohl-a-town-is-drowning-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1955,
   "source": "https://www.abebooks.co.uk/first-edition/Town-Drowning-Ballantine-Book-%23123-Pohl/32174886872/bd"
  }
 ],
 "Frederik Pohl::Gladiator-at-Law": [
  {
   "file": "frederik-pohl-gladiator-at-law-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1955,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?15491"
  },
  {
   "file": "frederik-pohl-gladiator-at-law-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1955,
   "source": "https://www.abebooks.com/first-edition/GLADIATOR-AT-LAW-Pohl-Frederik-Cyril-M-Kornbluth/32107470286/bd"
  }
 ],
 "Frederik Pohl::Preferred Risk": [
  {
   "file": "frederik-pohl-preferred-risk-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1962,
   "source": "https://isfdb.org/cgi-bin/title.cgi?188725"
  },
  {
   "file": "frederik-pohl-preferred-risk-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1955,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?26566"
  }
 ],
 "Frederik Pohl::Search the Sky": [
  {
   "file": "frederik-pohl-search-the-sky-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1954,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?29367"
  },
  {
   "file": "frederik-pohl-search-the-sky-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1954,
   "source": "https://www.abebooks.com/first-edition/Search-Sky-Frederik-Pohl-Kornbluth-Ballantine/30858177719/bd"
  }
 ],
 "Frederik Pohl::The Man of Cold Rages": [
  {
   "file": "frederik-pohl-the-man-of-cold-rages-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1958,
   "source": "https://www.abebooks.com/first-edition/MAN-COLD-RAGES-Pyramid-G368-Park/16799242424/bd"
  }
 ],
 "Frederik Pohl::The Space Merchants": [
  {
   "file": "frederik-pohl-the-space-merchants-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1953,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?140901"
  },
  {
   "file": "frederik-pohl-the-space-merchants-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1953,
   "source": "https://www.abebooks.com/first-edition/Space-Merchants-Frederik-Pohl-C.M-Kornbluth/15142898867/bd"
  }
 ],
 "Frederik Pohl::Undersea City": [
  {
   "file": "frederik-pohl-undersea-city-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1971,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?3521"
  },
  {
   "file": "frederik-pohl-undersea-city-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1958,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?52760"
  }
 ],
 "Frederik Pohl::Undersea Fleet": [
  {
   "file": "frederik-pohl-undersea-fleet-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1971,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?3520"
  },
  {
   "file": "frederik-pohl-undersea-fleet-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1956,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?3520"
  }
 ],
 "Frederik Pohl::Undersea Quest": [
  {
   "file": "frederik-pohl-undersea-quest-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1971,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?3519"
  }
 ],
 "Frederik Pohl::Wolfbane": [
  {
   "file": "frederik-pohl-wolfbane-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?3980"
  }
 ],
 "Frederik Pohl::The Man Who Ate the World": [
  {
   "file": "frederik-pohl-the-man-who-ate-the-world-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1960,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?43763"
  }
 ],
 "Frederik Pohl::Rogue Star": [
  {
   "file": "frederik-pohl-rogue-star-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1969,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?3518"
  }
 ],
 "Frederik Pohl::The Age of the Pussyfoot": [
  {
   "file": "frederik-pohl-the-age-of-the-pussyfoot-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1969,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?35045"
  }
 ],
 "Frederik Pohl::Beyond the Blue Event Horizon": [
  {
   "file": "frederik-pohl-beyond-the-blue-event-horizon-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1980,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345286444"
  },
  {
   "file": "frederik-pohl-beyond-the-blue-event-horizon-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1980,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345275356"
  }
 ],
 "Frederik Pohl::Critical Mass": [
  {
   "file": "frederik-pohl-critical-mass-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1977,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780553109481"
  }
 ],
 "Frederik Pohl::Day Million": [
  {
   "file": "frederik-pohl-day-million-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1970,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345019394"
  }
 ],
 "Frederik Pohl::Farthest Star": [
  {
   "file": "frederik-pohl-farthest-star-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1975,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345243300"
  }
 ],
 "Frederik Pohl::Gateway": [
  {
   "file": "frederik-pohl-gateway-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1978,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?261027"
  },
  {
   "file": "frederik-pohl-gateway-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1977,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312317805"
  }
 ],
 "Frederik Pohl::Gold at the Starbow's End": [
  {
   "file": "frederik-pohl-gold-at-the-starbow-s-end-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1972,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345027757"
  }
 ],
 "Frederik Pohl::In the Problem Pit": [
  {
   "file": "frederik-pohl-in-the-problem-pit-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1976,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780553088571"
  }
 ],
 "Frederik Pohl::Jem": [
  {
   "file": "frederik-pohl-jem-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1979,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780312441555"
  },
  {
   "file": "frederik-pohl-jem-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1980,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780553131345"
  }
 ],
 "Frederik Pohl::Man Plus": [
  {
   "file": "frederik-pohl-man-plus-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780394486765"
  },
  {
   "file": "frederik-pohl-man-plus-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1977,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780553107791"
  }
 ],
 "Frederik Pohl::Practical Politics 1972": [
  {
   "file": "frederik-pohl-practical-politics-1972-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1971,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345023636"
  }
 ],
 "Frederik Pohl::The Best of Frederik Pohl": [
  {
   "file": "frederik-pohl-the-best-of-frederik-pohl-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?35783"
  },
  {
   "file": "frederik-pohl-the-best-of-frederik-pohl-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1975,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345245076"
  }
 ],
 "Frederik Pohl::The Early Pohl": [
  {
   "file": "frederik-pohl-the-early-pohl-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780385110143"
  }
 ],
 "Frederik Pohl::The Way the Future Was": [
  {
   "file": "frederik-pohl-the-way-the-future-was-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1978,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345277145"
  },
  {
   "file": "frederik-pohl-the-way-the-future-was-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1979,
   "source": "https://www.abebooks.com/servlet/SearchResults?isbn=9780345260598"
  }
 ],
 "Frederik Pohl::Before the Universe": [
  {
   "file": "frederik-pohl-before-the-universe-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1980,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?3898+c"
  }
 ],
 "Frederik Pohl::The Cool War": [
  {
   "file": "frederik-pohl-the-cool-war-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1981,
   "source": "https://isfdb.org/cgi-bin/pl.cgi?37503"
  },
  {
   "file": "frederik-pohl-the-cool-war-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1982,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?275967"
  }
 ],
 "Frederik Pohl::Syzygy": [
  {
   "file": "frederik-pohl-syzygy-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1982,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?34177+c"
  }
 ],
 "Frederik Pohl::Planets Three": [
  {
   "file": "frederik-pohl-planets-three-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1982,
   "source": "https://www.abaa.org/book/1780649827"
  }
 ],
 "Frederik Pohl::Starburst": [
  {
   "file": "frederik-pohl-starburst-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://www.abebooks.com/9780345301956/Starburst-Pohl-Frederik-0345301951/plp"
  },
  {
   "file": "frederik-pohl-starburst-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1983,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?1125"
  }
 ],
 "Frederik Pohl::Wall Around a Star": [
  {
   "file": "frederik-pohl-wall-around-a-star-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1983,
   "source": "https://isfdb.org/cgi-bin/pl.cgi?53668"
  }
 ],
 "Frederik Pohl::Midas World": [
  {
   "file": "frederik-pohl-midas-world-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1983,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?29636"
  },
  {
   "file": "frederik-pohl-midas-world-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1984,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?22093+c"
  }
 ],
 "Frederik Pohl::Heechee Rendezvous": [
  {
   "file": "frederik-pohl-heechee-rendezvous-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1984,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?1801"
  },
  {
   "file": "frederik-pohl-heechee-rendezvous-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1985,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?16734+c"
  }
 ],
 "Frederik Pohl::The Merchants' War": [
  {
   "file": "frederik-pohl-the-merchants-war-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1984,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?44066"
  },
  {
   "file": "frederik-pohl-the-merchants-war-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?44073"
  }
 ],
 "Frederik Pohl::The Years of the City": [
  {
   "file": "frederik-pohl-the-years-of-the-city-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1984,
   "source": "https://www.abebooks.com/9780671499402/Years-City-Pohl-Frederik-0671499408/plp"
  },
  {
   "file": "frederik-pohl-the-years-of-the-city-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1985,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?349479+c"
  }
 ],
 "Frederik Pohl::Pohlstars": [
  {
   "file": "frederik-pohl-pohlstars-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1984,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?26371+c"
  }
 ],
 "Frederik Pohl::Black Star Rising": [
  {
   "file": "frederik-pohl-black-star-rising-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1985,
   "source": "https://isfdb.org/cgi-bin/pl.cgi?4685"
  },
  {
   "file": "frederik-pohl-black-star-rising-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?11910"
  }
 ],
 "Frederik Pohl::The Coming of the Quantum Cats": [
  {
   "file": "frederik-pohl-the-coming-of-the-quantum-cats-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://isfdb.stoecker.eu/cgi-bin/pl.cgi?37376"
  }
 ],
 "Frederik Pohl::Terror": [
  {
   "file": "frederik-pohl-terror-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://isfdb.org/cgi-bin/pl.cgi?34802"
  }
 ],
 "Frederik Pohl::The Annals of the Heechee": [
  {
   "file": "frederik-pohl-the-annals-of-the-heechee-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?35210"
  },
  {
   "file": "frederik-pohl-the-annals-of-the-heechee-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1988,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?35207"
  }
 ],
 "Frederik Pohl::Chernobyl": [
  {
   "file": "frederik-pohl-chernobyl-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?15651"
  },
  {
   "file": "frederik-pohl-chernobyl-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1988,
   "source": "https://www.abebooks.com/9780553271935/Chernobyl-Novel-Pohl-Frederick-0553271938/plp"
  }
 ],
 "Frederik Pohl::Our Best": [
  {
   "file": "frederik-pohl-our-best-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1987,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?656910"
  }
 ],
 "Frederik Pohl::Narabedla, Ltd.": [
  {
   "file": "frederik-pohl-narabedla-ltd-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1988,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?11908+0"
  },
  {
   "file": "frederik-pohl-narabedla-ltd-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1989,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?23403+f"
  }
 ],
 "Frederik Pohl::Land's End": [
  {
   "file": "frederik-pohl-land-s-end-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1988,
   "source": "https://www.abebooks.com/9780312930714/Lands-End-Pohl-Frederik-Williamson-0312930712/plp"
  },
  {
   "file": "frederik-pohl-land-s-end-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1989,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?19917"
  }
 ],
 "Frederik Pohl::The Day the Martians Came": [
  {
   "file": "frederik-pohl-the-day-the-martians-came-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1988,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?38105+c"
  },
  {
   "file": "frederik-pohl-the-day-the-martians-came-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1989,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?182553+c"
  }
 ],
 "Frederik Pohl::Homegoing": [
  {
   "file": "frederik-pohl-homegoing-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1989,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?17212+f"
  },
  {
   "file": "frederik-pohl-homegoing-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1990,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?17209"
  }
 ],
 "Frederik Pohl::The World at the End of Time": [
  {
   "file": "frederik-pohl-the-world-at-the-end-of-time-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1990,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?50465"
  },
  {
   "file": "frederik-pohl-the-world-at-the-end-of-time-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1991,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?421873+f"
  }
 ],
 "Frederik Pohl::The Gateway Trip": [
  {
   "file": "frederik-pohl-the-gateway-trip-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1990,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?40436"
  },
  {
   "file": "frederik-pohl-the-gateway-trip-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1992,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?188285+c"
  }
 ],
 "Frederik Pohl::The Singers of Time": [
  {
   "file": "frederik-pohl-the-singers-of-time-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1991,
   "source": "https://www.abebooks.com/9780385265072/Singers-Time-Williamson-Jack-Pohl-0385265077/plp"
  },
  {
   "file": "frederik-pohl-the-singers-of-time-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1991,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?47335"
  }
 ],
 "Frederik Pohl::Our Angry Earth": [
  {
   "file": "frederik-pohl-our-angry-earth-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1991,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?102893"
  },
  {
   "file": "frederik-pohl-our-angry-earth-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1993,
   "source": "https://www.abebooks.com/9780812520965/Angry-Earth-Asimov-Isaac-9780812520/plp"
  }
 ],
 "Frederik Pohl::Stopping at Slowyear": [
  {
   "file": "frederik-pohl-stopping-at-slowyear-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1992,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?33329"
  },
  {
   "file": "frederik-pohl-stopping-at-slowyear-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1992,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?33327"
  }
 ],
 "Frederik Pohl::Outnumbering the Dead": [
  {
   "file": "frederik-pohl-outnumbering-the-dead-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1992,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?380381"
  }
 ],
 "Frederik Pohl::All the Lives He Led": [
  {
   "file": "frederik-pohl-all-the-lives-he-led-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2011,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?343114+f"
  },
  {
   "file": "frederik-pohl-all-the-lives-he-led-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2012,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?365233"
  }
 ],
 "Frederik Pohl::Chasing Science": [
  {
   "file": "frederik-pohl-chasing-science-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2000,
   "source": "https://www.abebooks.com/9780312867119/Chasing-Science-Spectator-Sport-Pohl-9780312862/plp"
  }
 ],
 "Frederik Pohl::Mars Plus": [
  {
   "file": "frederik-pohl-mars-plus-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1994,
   "source": "https://www.abebooks.com/first-edition/Mars-Pohl-Frederik-Thomas-T-Baen/31085849963/bd"
  },
  {
   "file": "frederik-pohl-mars-plus-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1995,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32516045299"
  }
 ],
 "Frederik Pohl::Mining the Oort": [
  {
   "file": "frederik-pohl-mining-the-oort-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1992,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?1518"
  },
  {
   "file": "frederik-pohl-mining-the-oort-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1993,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?22316+c"
  }
 ],
 "Frederik Pohl::O Pioneer!": [
  {
   "file": "frederik-pohl-o-pioneer-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1998,
   "source": "https://www.abebooks.com/9780312861643/Pioneer-Pohl-Frederik-0312861648/plp"
  },
  {
   "file": "frederik-pohl-o-pioneer-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1999,
   "source": "https://www.abebooks.com/9780812545449/Pioneer-Pohl-Frederik-0812545443/plp"
  }
 ],
 "Frederik Pohl::Platinum Pohl": [
  {
   "file": "frederik-pohl-platinum-pohl-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2005,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?23423"
  }
 ],
 "Frederik Pohl::The Boy Who Would Live Forever": [
  {
   "file": "frederik-pohl-the-boy-who-would-live-forever-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2004,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?153224"
  },
  {
   "file": "frederik-pohl-the-boy-who-would-live-forever-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2005,
   "source": "https://isfdb.stoecker.eu/cgi-bin/pl.cgi?72975"
  }
 ],
 "Frederik Pohl::The Far Shore of Time": [
  {
   "file": "frederik-pohl-the-far-shore-of-time-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1999,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?39612+f"
  },
  {
   "file": "frederik-pohl-the-far-shore-of-time-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2000,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?645231"
  }
 ],
 "Frederik Pohl::The Last Theorem": [
  {
   "file": "frederik-pohl-the-last-theorem-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2008,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?259244+c"
  },
  {
   "file": "frederik-pohl-the-last-theorem-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2009,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?870588"
  }
 ],
 "Frederik Pohl::The Other End of Time": [
  {
   "file": "frederik-pohl-the-other-end-of-time-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1996,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?44923"
  },
  {
   "file": "frederik-pohl-the-other-end-of-time-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1997,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?44924+c"
  }
 ],
 "Frederik Pohl::The Siege of Eternity": [
  {
   "file": "frederik-pohl-the-siege-of-eternity-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1997,
   "source": "https://www.abebooks.com/9780312863753/Siege-Eternity-Pohl-Frederik-0312863756/plp"
  },
  {
   "file": "frederik-pohl-the-siege-of-eternity-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1998,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?47201+c"
  }
 ],
 "Frederik Pohl::The Voices of Heaven": [
  {
   "file": "frederik-pohl-the-voices-of-heaven-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1994,
   "source": "https://www.abebooks.com/9780312856434/Voices-Heaven-Pohl-Frederik-0312856431/plp"
  },
  {
   "file": "frederik-pohl-the-voices-of-heaven-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1995,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?49412"
  }
 ],
 "Frederik Pohl::Alternating Currents": [
  {
   "file": "frederik-pohl-alternating-currents-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1956,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?299358"
  },
  {
   "file": "frederik-pohl-alternating-currents-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1956,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?2308"
  }
 ],
 "Frederik Pohl::Slave Ship": [
  {
   "file": "frederik-pohl-slave-ship-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1957,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?30799"
  },
  {
   "file": "frederik-pohl-slave-ship-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?140871"
  }
 ],
 "Frederik Pohl::The Case Against Tomorrow": [
  {
   "file": "frederik-pohl-the-case-against-tomorrow-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?36784"
  }
 ],
 "Frederik Pohl::Tomorrow Times Seven": [
  {
   "file": "frederik-pohl-tomorrow-times-seven-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1959,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?51958"
  }
 ],
 "Frederik Pohl::Drunkard's Walk": [
  {
   "file": "frederik-pohl-drunkard-s-walk-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1960,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?11536"
  }
 ],
 "Frederik Pohl::Tiberius": [
  {
   "file": "frederik-pohl-tiberius-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1960,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?51350"
  }
 ],
 "Frederik Pohl::Turn Left at Thursday": [
  {
   "file": "frederik-pohl-turn-left-at-thursday-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1961,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?52488"
  }
 ],
 "Frederik Pohl::The Wonder Effect": [
  {
   "file": "frederik-pohl-the-wonder-effect-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1962,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?50381"
  }
 ],
 "Frederik Pohl::The Abominable Earthman": [
  {
   "file": "frederik-pohl-the-abominable-earthman-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1963,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?34973"
  }
 ],
 "Frederik Pohl::The Reefs of Space": [
  {
   "file": "frederik-pohl-the-reefs-of-space-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1964,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?45991"
  }
 ],
 "Frederik Pohl::Starchild": [
  {
   "file": "frederik-pohl-starchild-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1965,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?32918"
  }
 ],
 "Frederik Pohl::A Plague of Pythons": [
  {
   "file": "frederik-pohl-a-plague-of-pythons-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1965,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?281905"
  }
 ],
 "Frederik Pohl::Digits and Dastards": [
  {
   "file": "frederik-pohl-digits-and-dastards-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1966,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?331810"
  }
 ]
});

// ---- J.G. Ballard first-edition covers (added 2026-12-21) ----
// Traced first-edition photos: AbeBooks ISBN image service / AbeBooks first-edition
// seller listings, L. W. Currey, Mostly Dystopian Books; Wind from Nowhere via the
// Wikipedia first-edition file. Named gaps (no traceable first-edition photo found):
// The Drowned World Berkley F655 PB, The Burning World F961 PB, Terminal Beach F928 PB,
// The Terminal Beach Penguin US PB, The Crystal World Berkley X1380 PB,
// The Four-Dimensional Nightmare Gollancz HC, The Day of Forever Panther PB,
// The Disaster Area Cape HC, The Overloaded Man Panther PB.
Object.assign(bookCovers,{
 "J.G. Ballard::The Wind from Nowhere": [
  {
   "format": "paperback",
   "file": "j-g-ballard-the-wind-from-nowhere-paperback.jpg",
   "source": "https://en.wikipedia.org/wiki/File:The_Wind_from_Nowhere_1st.jpg",
   "year": 1962,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::The Drowned World": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-the-drowned-world-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780871404060-us.jpg",
   "year": 2012,
   "label": "Hardcover"
  }
 ],
 "J.G. Ballard::The Voices of Time and Other Stories": [
  {
   "format": "paperback",
   "file": "j-g-ballard-the-voices-of-time-and-other-stories-paperback.jpg",
   "source": "https://www.abebooks.com/first-edition/Voices-Time-Stories-Ballard-J-G/31830077371/bd",
   "year": 1962,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::Billenium": [
  {
   "format": "paperback",
   "file": "j-g-ballard-billenium-paperback.jpg",
   "source": "https://www.mostlydystopianbooks.com/pages/books/10574/j-g-ballard/billenium",
   "year": 1962,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::Passport to Eternity": [
  {
   "format": "paperback",
   "file": "j-g-ballard-passport-to-eternity-paperback.jpg",
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31992668877&dest=usa",
   "year": 1963,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::The Drought": [
  {
   "format": "paperback",
   "file": "j-g-ballard-the-drought-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780140027532-us.jpg",
   "year": 1977,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::The Crystal World": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-the-crystal-world-hardcover.jpg",
   "source": "https://www.abebooks.com/CRYSTAL-WORLD-Ballard-James-Graham-Farrar/31252762960/bd",
   "year": 1966,
   "label": "Hardcover"
  }
 ],
 "J.G. Ballard::The Impossible Man and Other Stories": [
  {
   "format": "paperback",
   "file": "j-g-ballard-the-impossible-man-and-other-stories-paperback.jpg",
   "source": "https://www.lwcurrey.com/pages/books/175204/ballard/the-impossible-man-and-other-stories",
   "year": 1966,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::Chronopolis and Other Stories": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-chronopolis-and-other-stories-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780399101410-us.jpg",
   "year": 1971,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-chronopolis-and-other-stories-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780425022122-us.jpg",
   "year": 1972,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::The Atrocity Exhibition": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-the-atrocity-exhibition-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780394482774-us.jpg",
   "year": 1972,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-the-atrocity-exhibition-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780940642188-us.jpg",
   "year": 1990,
   "label": "Trade"
  }
 ],
 "J.G. Ballard::Vermilion Sands": [
  {
   "format": "paperback",
   "file": "j-g-ballard-vermilion-sands-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780425019801-us.jpg",
   "year": 1971,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::Crash": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-crash-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780374130725-us.jpg",
   "year": 1973,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-crash-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780523004235-us.jpg",
   "year": 1974,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::Concrete Island": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-concrete-island-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780374128074-us.jpg",
   "year": 1974,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-concrete-island-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780394741079-us.jpg",
   "year": 1985,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::High-Rise": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-high-rise-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780030206511-us.jpg",
   "year": 1977,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-high-rise-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780445041813-us.jpg",
   "year": 1978,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::Low-Flying Aircraft and Other Stories": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-low-flying-aircraft-and-other-stories-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780224013116-us.jpg",
   "year": 1976,
   "label": "Hardcover"
  }
 ],
 "J.G. Ballard::The Best of J.G. Ballard": [
  {
   "format": "paperback",
   "file": "j-g-ballard-the-best-of-j-g-ballard-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780860079439-us.jpg",
   "year": 1977,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::The Best Short Stories of J.G. Ballard": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-the-best-short-stories-of-j-g-ballard-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780030425066-us.jpg",
   "year": 1978,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-the-best-short-stories-of-j-g-ballard-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780030456619-us.jpg",
   "year": 1978,
   "label": "Trade"
  }
 ],
 "J.G. Ballard::The Unlimited Dream Company": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-the-unlimited-dream-company-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780030524318-us.jpg",
   "year": 1979,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-the-unlimited-dream-company-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780671605377-us.jpg",
   "year": 1985,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::The Venus Hunters": [
  {
   "format": "paperback",
   "file": "j-g-ballard-the-venus-hunters-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780586051870-us.jpg",
   "year": 1980,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::Hello America": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-hello-america-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780881844559-us.jpg",
   "year": 1988,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-hello-america-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780881845471-us.jpg",
   "year": 1989,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::Myths of the Near Future": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-myths-of-the-near-future-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780224029360-us.jpg",
   "year": 1982,
   "label": "Hardcover"
  }
 ],
 "J.G. Ballard::Empire of the Sun": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-empire-of-the-sun-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780671530518-us.jpg",
   "year": 1984,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-empire-of-the-sun-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780671530532-us.jpg",
   "year": 1985,
   "label": "Mass Market"
  }
 ],
 "J.G. Ballard::The Day of Creation": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-the-day-of-creation-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780374135270-us.jpg",
   "year": 1988,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-the-day-of-creation-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780374525774-us.jpg",
   "year": 1999,
   "label": "Trade"
  }
 ],
 "J.G. Ballard::Memories of the Space Age": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-memories-of-the-space-age-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780870541575-us.jpg",
   "year": 1988,
   "label": "Hardcover"
  }
 ],
 "J.G. Ballard::Running Wild": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-running-wild-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780374252885-us.jpg",
   "year": 1989,
   "label": "Hardcover"
  }
 ],
 "J.G. Ballard::War Fever": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-war-fever-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780374286453-us.jpg",
   "year": 1991,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-war-fever-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780374525767-us.jpg",
   "year": 1999,
   "label": "Trade"
  }
 ],
 "J.G. Ballard::The Kindness of Women": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-the-kindness-of-women-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780374181109-us.jpg",
   "year": 1991,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-the-kindness-of-women-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780156471145-us.jpg",
   "year": 1993,
   "label": "Trade"
  }
 ],
 "J.G. Ballard::Rushing to Paradise": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-rushing-to-paradise-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780312131647-us.jpg",
   "year": 1995,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-rushing-to-paradise-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780312134150-us.jpg",
   "year": 1996,
   "label": "Trade"
  }
 ],
 "J.G. Ballard::Cocaine Nights": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-cocaine-nights-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9781887178662-us.jpg",
   "year": 1998,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-cocaine-nights-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9781582430171-us.jpg",
   "year": 1999,
   "label": "Trade"
  }
 ],
 "J.G. Ballard::Super-Cannes": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-super-cannes-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780312284190-us.jpg",
   "year": 2001,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-super-cannes-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780312306090-us.jpg",
   "year": 2002,
   "label": "Trade"
  }
 ],
 "J.G. Ballard::The Complete Short Stories": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-the-complete-short-stories-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780393072624-us.jpg",
   "year": 2009,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-the-complete-short-stories-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780393339291-us.jpg",
   "year": 2010,
   "label": "Trade"
  }
 ],
 "J.G. Ballard::Millennium People": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-millennium-people-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780393081770-us.jpg",
   "year": 2011,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-millennium-people-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780871404053-us.jpg",
   "year": 2012,
   "label": "Trade"
  }
 ],
 "J.G. Ballard::Kingdom Come": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-kingdom-come-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780871404039-us.jpg",
   "year": 2012,
   "label": "Hardcover"
  },
  {
   "format": "paperback",
   "file": "j-g-ballard-kingdom-come-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780871403193-us.jpg",
   "year": 2013,
   "label": "Trade"
  }
 ]
});

// Standardization pass 2026-12-21: Le Guin first-edition covers, each verified against its edition record (ISFDB / AbeBooks / eBay seller photos). See novelography-completeness-audit.md.
Object.assign(bookCovers,{
 "Ursula K. Le Guin::Rocannon's World": [
  {
   "file": "ursula-k-le-guin-rocannons-world-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1966,
   "source": "https://www.ebay.com/itm/336838488399"
  },
  {
   "file": "ursula-k-le-guin-rocannons-world-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1977,
   "source": "https://www.downtownbrown.com/pages/books/361431/ursula-k-le-guin/rocannons-world"
  }
 ],
 "Ursula K. Le Guin::Planet of Exile": [
  {
   "file": "ursula-k-le-guin-planet-of-exile-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1966,
   "source": "https://www.abebooks.com/first-edition/Mankind-Under-Leash-Planet-Exile-Thomas/32438994675/bd"
  }
 ],
 "Ursula K. Le Guin::City of Illusions": [
  {
   "file": "ursula-k-le-guin-city-of-illusions-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1967,
   "source": "https://www.abebooks.com/first-edition/City-Illusions-Ursula-K-Guin-Ace/32488084450/bd"
  }
 ],
 "Ursula K. Le Guin::A Wizard of Earthsea": [
  {
   "file": "ursula-k-le-guin-a-wizard-of-earthsea-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1968,
   "source": "https://www.abebooks.com/first-edition/Wizard-Earthsea-1st-Trade-Edition-Printing/32231762232/bd"
  },
  {
   "file": "ursula-k-le-guin-a-wizard-of-earthsea-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1970,
   "source": "https://www.abebooks.com/signed-first-edition/WIZARD-EARTHSEA-SIGNED-GUIN-LEO-DIANE/31844072757/bd"
  }
 ],
 "Ursula K. Le Guin::The Left Hand of Darkness": [
  {
   "file": "ursula-k-le-guin-the-left-hand-of-darkness-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1969,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32465579229"
  },
  {
   "file": "ursula-k-le-guin-the-left-hand-of-darkness-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1969,
   "source": "https://www.robertgavora.com/pages/books/58965/ursula-k-le-guin/the-left-hand-of-darkness"
  }
 ],
 "Ursula K. Le Guin::The Tombs of Atuan": [
  {
   "file": "ursula-k-le-guin-the-tombs-of-atuan-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1971,
   "source": "https://www.bidsquare.com/online-auctions/potter-potter/le-guin-ursula-k-1929-2018-the-tombs-of-atuan-illustr-8756906"
  }
 ],
 "Ursula K. Le Guin::The Lathe of Heaven": [
  {
   "file": "ursula-k-le-guin-the-lathe-of-heaven-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1971,
   "source": "https://www.abebooks.com/signed-first-edition/Lathe-Heaven-Guin-Ursula-K-Charles/31724741959/bd"
  }
 ],
 "Ursula K. Le Guin::The Farthest Shore": [
  {
   "file": "ursula-k-le-guin-the-farthest-shore-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1972,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32465354038"
  },
  {
   "file": "ursula-k-le-guin-the-farthest-shore-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1975,
   "source": "https://booksfromthecrypt.chrislands.com/products/category/3/~/product_author_asc?page=102"
  }
 ],
 "Ursula K. Le Guin::The Dispossessed": [
  {
   "file": "ursula-k-le-guin-the-dispossessed-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1974,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32359285809"
  },
  {
   "file": "ursula-k-le-guin-the-dispossessed-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1975,
   "source": "https://www.ebay.com/itm/206580002563"
  }
 ],
 "Ursula K. Le Guin::The Wind's Twelve Quarters": [
  {
   "file": "ursula-k-le-guin-the-winds-twelve-quarters-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://www.abebooks.com/first-edition/WINDS-TWELVE-QUARTERS-Guin-Ursula-K/32359284833/bd"
  },
  {
   "file": "ursula-k-le-guin-the-winds-twelve-quarters-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1976,
   "source": "https://openlibrary.org/isbn/055302907X"
  }
 ],
 "Ursula K. Le Guin::The Word for World Is Forest": [
  {
   "file": "ursula-k-le-guin-the-word-for-world-is-forest-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://openlibrary.org/isbn/0399117164"
  },
  {
   "file": "ursula-k-le-guin-the-word-for-world-is-forest-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1976,
   "source": "https://openlibrary.org/isbn/0425032795"
  }
 ],
 "Ursula K. Le Guin::Very Far Away from Anywhere Else": [
  {
   "file": "ursula-k-le-guin-very-far-away-from-anywhere-else-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://www.abebooks.com/signed-first-edition/Far-Away-Anywhere-Guin-Ursula-K/32227315181/bd"
  }
 ],
 "Ursula K. Le Guin::Orsinian Tales": [
  {
   "file": "ursula-k-le-guin-orsinian-tales-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://www.abebooks.com/signed-first-edition/Orsinian-Tales-Guin-Ursula-K-Harper/31639683243/bd"
  }
 ],
 "Ursula K. Le Guin::Malafrena": [
  {
   "file": "ursula-k-le-guin-malafrena-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1979,
   "source": "https://www.abebooks.com/signed-first-edition/Malafrena-Guin-Ursula-K-Putnam/32018337421/bd"
  },
  {
   "file": "ursula-k-le-guin-malafrena-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1980,
   "source": "https://openlibrary.org/isbn/0425046478"
  }
 ],
 "Ursula K. Le Guin::The Compass Rose": [
  {
   "file": "ursula-k-le-guin-the-compass-rose-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://www.abebooks.co.uk/signed/COMPASS-ROSE-Signed-Guin-Ursula-K/32520847734/bd"
  },
  {
   "file": "ursula-k-le-guin-the-compass-rose-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1983,
   "source": "https://isfdb.org/cgi-bin/pl.cgi?101291"
  }
 ],
 "Ursula K. Le Guin::The Eye of the Heron": [
  {
   "file": "ursula-k-le-guin-the-eye-of-the-heron-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1983,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?7660"
  }
 ],
 "Ursula K. Le Guin::Always Coming Home": [
  {
   "file": "ursula-k-le-guin-always-coming-home-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1985,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?109001+c"
  },
  {
   "file": "ursula-k-le-guin-always-coming-home-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 1985,
   "source": "https://isfdb.stoecker.eu/cgi-bin/pl.cgi?104671+c"
  }
 ],
 "Ursula K. Le Guin::Buffalo Gals and Other Animal Presences": [
  {
   "file": "ursula-k-le-guin-buffalo-gals-and-other-animal-presences-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?39287"
  },
  {
   "file": "ursula-k-le-guin-buffalo-gals-and-other-animal-presences-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 1988,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?111571+c"
  }
 ],
 "Ursula K. Le Guin::The New Atlantis": [
  {
   "file": "ursula-k-le-guin-the-new-atlantis-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1989,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?36136"
  }
 ],
 "Ursula K. Le Guin::Tehanu": [
  {
   "file": "ursula-k-le-guin-tehanu-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1990,
   "source": "https://isfdb.stoecker.eu/cgi-bin/pl.cgi?34656+f"
  },
  {
   "file": "ursula-k-le-guin-tehanu-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1991,
   "source": "https://isfdb.stoecker.eu/cgi-bin/pl.cgi?34652+c"
  }
 ],
 "Ursula K. Le Guin::Searoad: Chronicles of Klatsand": [
  {
   "file": "ursula-k-le-guin-searoad-chronicles-of-klatsand-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1991,
   "source": "https://isfdb.org/cgi-bin/pl.cgi?29376"
  }
 ],
 "Ursula K. Le Guin::A Fisherman of the Inland Sea": [
  {
   "file": "ursula-k-le-guin-a-fisherman-of-the-inland-sea-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1994,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?577+c"
  }
 ],
 "Ursula K. Le Guin::Four Ways to Forgiveness": [
  {
   "file": "ursula-k-le-guin-four-ways-to-forgiveness-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1995,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?36813"
  }
 ],
 "Ursula K. Le Guin::Unlocking the Air and Other Stories": [
  {
   "file": "ursula-k-le-guin-unlocking-the-air-and-other-stories-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1996,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?52881+c"
  }
 ],
 "Ursula K. Le Guin::The Telling": [
  {
   "file": "ursula-k-le-guin-the-telling-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2000,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?48386+c"
  }
 ],
 "Ursula K. Le Guin::Tales from Earthsea": [
  {
   "file": "ursula-k-le-guin-tales-from-earthsea-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2001,
   "source": "https://isfdb.stoecker.eu/cgi-bin/title.cgi?39404+0"
  }
 ],
 "Ursula K. Le Guin::The Other Wind": [
  {
   "file": "ursula-k-le-guin-the-other-wind-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2001,
   "source": "https://www.isfdb.org/cgi-bin/pl.cgi?44957"
  }
 ],
 "Ursula K. Le Guin::The Birthday of the World and Other Stories": [
  {
   "file": "ursula-k-le-guin-the-birthday-of-the-world-and-other-stories-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2002,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?102067"
  }
 ],
 "Ursula K. Le Guin::Changing Planes": [
  {
   "file": "ursula-k-le-guin-changing-planes-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2003,
   "source": "https://locusmag.com/index/yr2003/t29.htm"
  }
 ],
 "Ursula K. Le Guin::Gifts": [
  {
   "file": "ursula-k-le-guin-gifts-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2004,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?152853"
  }
 ],
 "Ursula K. Le Guin::Voices": [
  {
   "file": "ursula-k-le-guin-voices-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2006,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?348591"
  }
 ],
 "Ursula K. Le Guin::Powers": [
  {
   "file": "ursula-k-le-guin-powers-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2007,
   "source": "https://www.isfdb.org/cgi-bin/title.cgi?657813"
  }
 ],
 "Ursula K. Le Guin::Lavinia": [
  {
   "file": "ursula-k-le-guin-lavinia-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2008,
   "source": "https://www.abebooks.com/9780151014248/Lavinia-Guin-Ursula-K-0151014248/plp"
  }
 ],
 "Ursula K. Le Guin::The Wild Girls": [
  {
   "file": "ursula-k-le-guin-the-wild-girls-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2011,
   "source": "https://pmpress.org/product/the-wild-girls"
  }
 ],
 "Ursula K. Le Guin::The Unreal and the Real: Where on Earth": [
  {
   "file": "ursula-k-le-guin-the-unreal-and-the-real-where-on-earth-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2012,
   "source": "https://smallbeerpress.com/books/2012/11/27/the-unreal-and-the-real-where-on-earth/"
  }
 ],
 "Ursula K. Le Guin::The Unreal and the Real: Outer Space, Inner Lands": [
  {
   "file": "ursula-k-le-guin-the-unreal-and-the-real-outer-space-inner-lands-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2012,
   "source": "https://smallbeerpress.com/books/2012/11/27/the-unreal-and-the-real-outer-space-inner-lands/"
  }
 ],
 "Ursula K. Le Guin::The Found and the Lost": [
  {
   "file": "ursula-k-le-guin-the-found-and-the-lost-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2016,
   "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?51706+37"
  }
 ]
});

// ---- Scott's disaster-shelf batch (added 2026-12-21) ----
Object.assign(bookCovers,{"Gordon Williams::From Scenes Like These": [{"format": "hardcover", "file": "gordon-williams-from-scenes-like-these-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780436571022-us.jpg", "year": 1968, "label": "Hardcover"}], "Gordon Williams::The Siege of Trencher's Farm": [{"format": "paperback", "file": "gordon-williams-the-siege-of-trenchers-farm-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780583118392-us.jpg", "year": 1972, "label": "Mass Market"}], "Gordon Williams::They Used to Play on Grass": [{"format": "hardcover", "file": "gordon-williams-they-used-to-play-on-grass-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780340156513-us.jpg", "year": 1971, "label": "Hardcover"}], "Gordon Williams::The Bornless Keeper": [{"format": "hardcover", "file": "gordon-williams-the-bornless-keeper-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780802753144-us.jpg", "year": 1975, "label": "Hardcover"}], "Gordon Williams::Big Morning Blues": [{"format": "hardcover", "file": "gordon-williams-big-morning-blues-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780340191316-us.jpg", "year": 1974, "label": "Hardcover"}], "Gordon Williams::Hazell Plays Solomon": [{"format": "hardcover", "file": "gordon-williams-hazell-plays-solomon-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780802753298-us.jpg", "year": 1975, "label": "Hardcover"}], "Gordon Williams::Hazell and the Three-Card Trick": [{"format": "hardcover", "file": "gordon-williams-hazell-and-the-three-card-trick-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780333180884-us.jpg", "year": 1975, "label": "Hardcover"}], "Gordon Williams::The Duellists": [{"format": "paperback", "file": "gordon-williams-the-duellists-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780671819309-us.jpg", "year": 1978, "label": "Mass Market"}], "Gordon Williams::The Micronauts": [{"format": "paperback", "file": "gordon-williams-the-micronauts-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553111392-us.jpg", "year": 1977, "label": "Mass Market"}], "Gordon Williams::The Microcolony": [{"format": "paperback", "file": "gordon-williams-the-microcolony-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553121032-us.jpg", "year": 1979, "label": "Mass Market"}], "Gordon Williams::Revolt of the Micronauts": [{"format": "paperback", "file": "gordon-williams-revolt-of-the-micronauts-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553201079-us.jpg", "year": 1981, "label": "Mass Market"}], "Gordon Williams::Pomeroy, an American Diplomat": [{"format": "hardcover", "file": "gordon-williams-pomeroy-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780877953890-us.jpg", "year": 1982, "label": "Hardcover"}], "Crawford Kilian::The Empire of Time": [{"format": "paperback", "file": "crawford-kilian-the-empire-of-time-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780345279385-us-300.jpg", "year": 1978, "label": "Mass Market"}], "Crawford Kilian::Icequake": [{"format": "paperback", "file": "crawford-kilian-icequake-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553131147-us-300.jpg", "year": 1980, "label": "Mass Market"}], "Crawford Kilian::Eyas": [{"format": "paperback", "file": "crawford-kilian-eyas-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553209303-us-300.jpg", "year": 1982, "label": "Mass Market"}], "Crawford Kilian::Tsunami": [{"format": "hardcover", "file": "crawford-kilian-tsunami-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780888943668-us-300.jpg", "year": 1983, "label": "Hardcover"}, {"format": "paperback", "file": "crawford-kilian-tsunami-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553242591-us-300.jpg", "year": 1984, "label": "Mass Market"}], "Crawford Kilian::Brother Jonathan": [{"format": "paperback", "file": "crawford-kilian-brother-jonathan-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780441082278-us-300.jpg", "year": 1985, "label": "Mass Market"}], "Crawford Kilian::Lifter": [{"format": "paperback", "file": "crawford-kilian-lifter-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780441483044-us-300.jpg", "year": 1986, "label": "Mass Market"}], "Crawford Kilian::The Fall of the Republic": [{"format": "paperback", "file": "crawford-kilian-the-fall-of-the-republic-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780345342737-us-300.jpg", "year": 1987, "label": "Mass Market"}], "Crawford Kilian::Rogue Emperor": [{"format": "paperback", "file": "crawford-kilian-rogue-emperor-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780345350787-us-300.jpg", "year": 1988, "label": "Mass Market"}], "Crawford Kilian::Gryphon": [{"format": "paperback", "file": "crawford-kilian-gryphon-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780345357304-us-300.jpg", "year": 1989, "label": "Mass Market"}], "Crawford Kilian::Greenmagic": [{"format": "paperback", "file": "crawford-kilian-greenmagic-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780345361400-us-300.jpg", "year": 1992, "label": "Mass Market"}], "Crawford Kilian::Redmagic": [{"format": "paperback", "file": "crawford-kilian-redmagic-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780345383709-us-300.jpg", "year": 1995, "label": "Mass Market"}], "Douglas Orgill & John Gribbin::The Sixth Winter": [{"format": "hardcover", "file": "orgill-gribbin-the-sixth-winter-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780671250164-us.jpg", "year": 1979, "label": "Hardcover"}, {"format": "paperback", "file": "orgill-gribbin-the-sixth-winter-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780345292421-us.jpg", "year": 1981, "label": "Mass Market"}], "John Baxter::The Off-Worlders": [{"format": "paperback", "file": "john-baxter-the-off-worlders-paperback.jpg", "source": "https://www.ebay.com/itm/267166588792", "year": 1966, "label": "Mass Market"}], "John Baxter::The Bidders": [{"format": "paperback", "file": "john-baxter-the-bidders-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780425046043-us.jpg", "year": 1980, "label": "Mass Market"}], "John Baxter::The Kid": [{"format": "hardcover", "file": "john-baxter-the-kid-hardcover.jpg", "source": "https://archive.org/details/kid0000baxt", "year": 1981, "label": "Hardcover"}], "David Howell::Aftershock": [{"format": "paperback", "file": "david-howell-aftershock-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780515054545-us.jpg", "year": 1981, "label": "Mass Market"}], "Lawrence Huff::Dome": [{"format": "paperback", "file": "lawrence-huff-dome-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780671831820-us.jpg", "year": 1979, "label": "Mass Market"}], "Michael Scheff & David Spector::Airport '77": [{"format": "paperback", "file": "michael-scheff-david-spector-airport-77-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780425034828-us.jpg", "year": 1977, "label": "Mass Market"}], "David Campbell Hill & Albert Fay Hill::The Deadly Messiah": [{"format": "hardcover", "file": "david-campbell-hill-albert-fay-hill-the-deadly-messiah-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780689107467-us.jpg", "year": 1976, "label": "Hardcover"}, {"format": "paperback", "file": "david-campbell-hill-albert-fay-hill-the-deadly-messiah-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780380009695-us.jpg", "year": 1977, "label": "Mass Market"}], "David Campbell Hill & Albert Fay Hill::Invader": [{"format": "paperback", "file": "david-campbell-hill-albert-fay-hill-invader-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780515054156-us.jpg", "year": 1981, "label": "Mass Market"}], "Robert Stuart Nathan::Amusement Park": [{"format": "hardcover", "file": "robert-stuart-nathan-amusement-park-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780803701502-us.jpg", "year": 1977, "label": "Hardcover"}, {"format": "paperback", "file": "robert-stuart-nathan-amusement-park-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780449239605-us.jpg", "year": 1980, "label": "Mass Market"}], "Robert Stuart Nathan::Rising Higher": [{"format": "hardcover", "file": "robert-stuart-nathan-rising-higher-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780803772519-us.jpg", "year": 1981, "label": "Hardcover"}], "Robert Stuart Nathan::The White Tiger": [{"format": "hardcover", "file": "robert-stuart-nathan-the-white-tiger-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780671633387-us.jpg", "year": 1987, "label": "Hardcover"}, {"format": "paperback", "file": "robert-stuart-nathan-the-white-tiger-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780446352062-us.jpg", "year": 1988, "label": "Mass Market"}], "Robert Stuart Nathan::The Bushido Code": [{"format": "paperback", "file": "robert-stuart-nathan-the-bushido-code-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780449144381-us.jpg", "year": 1981, "label": "Mass Market"}], "Robert Stuart Nathan::The Religion": [{"format": "hardcover", "file": "robert-stuart-nathan-the-religion-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780453004121-us.jpg", "year": 1982, "label": "Hardcover"}, {"format": "paperback", "file": "robert-stuart-nathan-the-religion-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451121196-us.jpg", "year": 1983, "label": "Mass Market"}], "Robert Stuart Nathan::The Legend": [{"format": "paperback", "file": "robert-stuart-nathan-the-legend-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451132666-us.jpg", "year": 1984, "label": "Mass Market"}], "Robert Stuart Nathan::In the Deep Woods": [{"format": "hardcover", "file": "robert-stuart-nathan-in-the-deep-woods-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780312025885-us.jpg", "year": 1989, "label": "Hardcover"}, {"format": "paperback", "file": "robert-stuart-nathan-in-the-deep-woods-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780312920944-us.jpg", "year": 1990, "label": "Mass Market"}]});

// ---- Christopher Hyde cover sweep + disaster-shelf stragglers (added 2026-12-21) ----
Object.assign(bookCovers, {"Christopher Hyde::The Wave": [{"format": "hardcover", "file": "christopher-hyde-the-wave-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780385147620-us.jpg", "year": 1979, "label": "Hardcover"}, {"format": "paperback", "file": "christopher-hyde-the-wave-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780872168480-us.jpg", "year": 1981, "label": "Mass Market"}], "Christopher Hyde::The Icarus Seal": [{"format": "hardcover", "file": "christopher-hyde-the-icarus-seal-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780395320440-us.jpg", "year": 1982, "label": "Hardcover"}, {"format": "paperback", "file": "christopher-hyde-the-icarus-seal-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553237856-us.jpg", "year": 1983, "label": "Mass Market"}], "Christopher Hyde::Styx": [{"format": "paperback", "file": "christopher-hyde-styx-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780867211733-us.jpg", "year": 1982, "label": "Mass Market"}], "Christopher Hyde::Locksley": [{"format": "hardcover", "file": "christopher-hyde-locksley-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780312494285-us.jpg", "year": 1983, "label": "Hardcover"}, {"format": "paperback", "file": "christopher-hyde-locksley-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780140069396-us.jpg", "year": 1985, "label": "Paperback"}], "Christopher Hyde::Maxwell's Train": [{"format": "hardcover", "file": "christopher-hyde-maxwells-train-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780002228442-us.jpg", "year": 1984, "label": "Hardcover"}], "Christopher Hyde::Jericho Falls": [{"format": "hardcover", "file": "christopher-hyde-jericho-falls-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780671699192-us.jpg", "year": 1988, "label": "Hardcover"}], "Christopher Hyde::Crestwood Heights": [{"format": "paperback", "file": "christopher-hyde-crestwood-heights-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780380753710-us.jpg", "year": 1988, "label": "Mass Market"}, {"format": "hardcover", "file": "christopher-hyde-crestwood-heights-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780671699420-uk.jpg", "year": 1989, "label": "Hardcover"}], "Christopher Hyde::Egypt Green": [{"format": "hardcover", "file": "christopher-hyde-egypt-green-hardcover.jpg", "source": "https://isfdb.org/cgi-bin/pl.cgi?288067", "year": 1989, "label": "Hardcover"}], "Christopher Hyde::White Lies": [{"format": "hardcover", "file": "christopher-hyde-white-lies-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780688090531-us.jpg", "year": 1991, "label": "Hardcover"}, {"format": "paperback", "file": "christopher-hyde-white-lies-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780380709007-us.jpg", "year": 1993, "label": "Mass Market"}], "Christopher Hyde::Black Dragon": [{"format": "hardcover", "file": "christopher-hyde-black-dragon-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780688108977-us.jpg", "year": 1992, "label": "Hardcover"}, {"format": "paperback", "file": "christopher-hyde-black-dragon-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780380718788-us.jpg", "year": 1993, "label": "Mass Market"}], "Christopher Hyde::A Gathering of Saints": [{"format": "hardcover", "file": "christopher-hyde-a-gathering-of-saints-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780671875800-us.jpg", "year": 1996, "label": "Hardcover"}, {"format": "paperback", "file": "christopher-hyde-a-gathering-of-saints-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780671875817-us.jpg", "year": 1997, "label": "Mass Market"}], "Christopher Hyde::The Second Assassin": [{"format": "paperback", "file": "christopher-hyde-the-second-assassin-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451410306-us.jpg", "year": 2002, "label": "Mass Market"}], "Christopher Hyde::Wisdom of the Bones": [{"format": "paperback", "file": "christopher-hyde-wisdom-of-the-bones-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451410658-us.jpg", "year": 2003, "label": "Mass Market"}], "Christopher Hyde::The House of Special Purpose": [{"format": "paperback", "file": "christopher-hyde-the-house-of-special-purpose-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451411082-us.jpg", "year": 2004, "label": "Mass Market"}], "Christopher Hyde::An American Spy": [{"format": "paperback", "file": "christopher-hyde-an-american-spy-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451214898-us.jpg", "year": 2005, "label": "Mass Market"}], "Christopher Hyde::Watch Me": [{"format": "paperback", "file": "christopher-hyde-watch-me-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780312959975-us.jpg", "year": 1996, "label": "Mass Market"}], "Christopher Hyde::Unforgiven": [{"format": "hardcover", "file": "christopher-hyde-unforgiven-hardcover.jpg", "source": "https://www.morgansrarebooks.com/products/unforgiven-by-a-j-holt", "year": 1997, "label": "Hardcover"}], "Christopher Hyde::Catch Me": [{"format": "hardcover", "file": "christopher-hyde-catch-me-hardcover.jpg", "source": "https://pictures.abebooks.com/isbn/9780312199722-us.jpg", "year": 1999, "label": "Hardcover"}, {"format": "paperback", "file": "christopher-hyde-catch-me-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780312971304-us.jpg", "year": 2001, "label": "Mass Market"}], "Christopher Hyde::Michelangelo's Notebook": [{"format": "paperback", "file": "christopher-hyde-michelangelos-notebook-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451411860-us.jpg", "year": 2005, "label": "Mass Market"}], "Christopher Hyde::The Lucifer Gospel": [{"format": "paperback", "file": "christopher-hyde-the-lucifer-gospel-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451412232-us.jpg", "year": 2006, "label": "Mass Market"}], "Christopher Hyde::Rembrandt's Ghost": [{"format": "paperback", "file": "christopher-hyde-rembrandts-ghost-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451221759-us.jpg", "year": 2007, "label": "Mass Market"}], "Christopher Hyde::The Aztec Heresy": [{"format": "paperback", "file": "christopher-hyde-the-aztec-heresy-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451224521-us.jpg", "year": 2008, "label": "Mass Market"}], "Christopher Hyde::The Sword of the Templars": [{"format": "paperback", "file": "christopher-hyde-the-sword-of-the-templars-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451227409-us.jpg", "year": 2009, "label": "Mass Market"}], "Christopher Hyde::The Templar Cross": [{"format": "paperback", "file": "christopher-hyde-the-templar-cross-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451228857-us.jpg", "year": 2010, "label": "Mass Market"}], "Christopher Hyde::The Templar Throne": [{"format": "paperback", "file": "christopher-hyde-the-templar-throne-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451230683-us.jpg", "year": 2010, "label": "Mass Market"}], "Christopher Hyde::The Templar Conspiracy": [{"format": "paperback", "file": "christopher-hyde-the-templar-conspiracy-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451231901-us.jpg", "year": 2011, "label": "Mass Market"}], "Christopher Hyde::The Templar Legion": [{"format": "paperback", "file": "christopher-hyde-the-templar-legion-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451233585-us.jpg", "year": 2011, "label": "Mass Market"}], "Christopher Hyde::Red Templar": [{"format": "paperback", "file": "christopher-hyde-red-templar-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451236302-us.jpg", "year": 2012, "label": "Mass Market"}], "Christopher Hyde::Valley of the Templars": [{"format": "paperback", "file": "christopher-hyde-valley-of-the-templars-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451237156-us.jpg", "year": 2012, "label": "Mass Market"}], "Christopher Hyde::Lost City of the Templars": [{"format": "paperback", "file": "christopher-hyde-lost-city-of-the-templars-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451238917-us.jpg", "year": 2013, "label": "Mass Market"}], "Christopher Hyde::Secret of the Templars": [{"format": "paperback", "file": "christopher-hyde-secret-of-the-templars-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780451415707-us.jpg", "year": 2015, "label": "Mass Market"}], "Crawford Kilian::Icequake": [{"format": "hardcover", "file": "crawford-kilian-icequake-hardcover.jpg", "source": "https://isfdb.org/cgi-bin/pl.cgi?395161", "year": 1979, "label": "Hardcover"}, {"format": "paperback", "file": "crawford-kilian-icequake-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780553131147-us-300.jpg", "year": 1980, "label": "Mass Market"}], "Lawrence De Marino::The Odyssey Project": [{"format": "paperback", "file": "lawrence-de-marino-the-odyssey-project-paperback.jpg", "source": "https://pictures.abebooks.com/isbn/9780517007006-us.jpg", "year": 1989, "label": "Mass Market"}]});

// Live cover hunt 2026-12-21: seller-photo sweep (McBain, Matheson, MacDonald, Leonard, Bloch, Ballard, Forsyth, Hyde, Chase).
Object.assign(bookCovers, {
 "Ed McBain::Killer's Choice": [
  {
   "file": "ed-mcbain-killers-choice-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://images.bookfever.com/production/11/70719---200.jpg?v=1727136307"
  }
 ],
 "Ed McBain::Sadie When She Died": [
  {
   "file": "ed-mcbain-sadie-when-she-died-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1972,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30885835799"
  },
  {
   "file": "ed-mcbain-sadie-when-she-died-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1973,
   "source": "https://pictures.abebooks.com/isbn/9780451055705-us.jpg"
  }
 ],
 "Ed McBain::Let's Hear It for the Deaf Man": [
  {
   "file": "ed-mcbain-lets-hear-it-for-the-deaf-man-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1973,
   "source": "https://pictures.abebooks.com/isbn/9780385016001-us.jpg"
  },
  {
   "file": "ed-mcbain-lets-hear-it-for-the-deaf-man-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1974,
   "source": "https://pictures.abebooks.com/isbn/9780451057945-us.jpg"
  }
 ],
 "Ed McBain::So Long as You Both Shall Live": [
  {
   "file": "ed-mcbain-so-long-as-you-both-shall-live-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32408563802"
  },
  {
   "file": "ed-mcbain-so-long-as-you-both-shall-live-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1977,
   "source": "https://pictures.abebooks.com/isbn/9780451077493-us.jpg"
  }
 ],
 "Richard Matheson::Someone Is Bleeding": [
  {
   "file": "richard-matheson-someone-is-bleeding-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1953,
   "source": "https://pictures.abebooks.com/inventory/32024964825.jpg"
  }
 ],
 "Richard Matheson::Fury on Sunday": [
  {
   "file": "richard-matheson-fury-on-sunday-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1953,
   "source": "https://pictures.abebooks.com/inventory/31004474125.jpg"
  }
 ],
 "Richard Matheson::Born of Man and Woman": [
  {
   "file": "richard-matheson-born-of-man-and-woman-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1954,
   "source": "https://pictures.abebooks.com/inventory/31854774523.jpg"
  }
 ],
 "Richard Matheson::Third from the Sun": [
  {
   "file": "richard-matheson-third-from-the-sun-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1955,
   "source": "https://pictures.abebooks.com/inventory/31919786288.jpg"
  }
 ],
 "Richard Matheson::The Shores of Space": [
  {
   "file": "richard-matheson-the-shores-of-space-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://pictures.abebooks.com/inventory/953545840.jpg"
  }
 ],
 "Richard Matheson::A Stir of Echoes": [
  {
   "file": "richard-matheson-a-stir-of-echoes-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1958,
   "source": "https://pictures.abebooks.com/inventory/31732092003.jpg"
  }
 ],
 "Richard Matheson::Ride the Nightmare": [
  {
   "file": "richard-matheson-ride-the-nightmare-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1959,
   "source": "https://pictures.abebooks.com/inventory/30943091197.jpg"
  }
 ],
 "Richard Matheson::The Beardless Warriors": [
  {
   "file": "richard-matheson-the-beardless-warriors-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1961,
   "source": "https://pictures.abebooks.com/inventory/32296258638.jpg"
  }
 ],
 "Richard Matheson::Shock!": [
  {
   "file": "richard-matheson-shock-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1961,
   "source": "https://pictures.abebooks.com/inventory/31854780058.jpg"
  }
 ],
 "Richard Matheson::Shock II": [
  {
   "file": "richard-matheson-shock-ii-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1964,
   "source": "https://pictures.abebooks.com/inventory/32549360119.jpg"
  }
 ],
 "Richard Matheson::Shock III": [
  {
   "file": "richard-matheson-shock-iii-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1966,
   "source": "https://pictures.abebooks.com/inventory/31854776447.jpg"
  }
 ],
 "Richard Matheson::Shock Waves": [
  {
   "file": "richard-matheson-shock-waves-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1970,
   "source": "https://pictures.abebooks.com/inventory/32112410695.jpg"
  }
 ],
 "Richard Matheson::The Shrinking Man": [
  {
   "file": "richard-matheson-the-shrinking-man-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1979,
   "source": "https://pictures.abebooks.com/isbn/9780839825470-us.jpg",
   "detail": "Gregg Press · binding · issued without a dust jacket"
  },
  {
   "file": "richard-matheson-the-shrinking-man-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1956,
   "source": "https://pictures.abebooks.com/inventory/31778661672.jpg"
  }
 ],
 "Richard Matheson::Bid Time Return": [
  {
   "file": "richard-matheson-bid-time-return-paperback.jpg",
   "format": "paperback",
   "label": "Paperback",
   "year": 1976,
   "source": "https://pictures.abebooks.com/isbn/9780345248107-us.jpg",
   "detail": "Ballantine · $1.75 · original title"
  },
  {
   "file": "richard-matheson-bid-time-return-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://www.biblio.com/book/bid-time-return-matheson-richard/d/1720069947"
  }
 ],
 "Richard Matheson::Woman": [
  {
   "file": "richard-matheson-woman-paperback.jpg",
   "format": "paperback",
   "label": "Paperback",
   "year": 2005,
   "source": "https://pictures.abebooks.com/isbn/9781887368759-us.jpg",
   "detail": "Gauntlet trade paperback · $12.95 · Harry O. Morris cover · no mass market exists"
  },
  {
   "file": "richard-matheson-woman-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2005,
   "source": "https://pictures.abebooks.com/inventory/30171629156.jpg"
  }
 ],
 "John D. MacDonald::Weep for Me": [
  {
   "file": "john-d-macdonald-weep-for-me-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1951,
   "source": "https://www.betweenthecovers.com/btc/reference_library/title/1014853"
  }
 ],
 "John D. MacDonald::On the Run": [
  {
   "file": "john-d-macdonald-on-the-run-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1963,
   "source": "https://www.rulit.me/data/programs/images/on-the-run-where-the-body-lies_1135677.jpg"
  }
 ],
 "John D. MacDonald::The Scarlet Ruse": [
  {
   "file": "john-d-macdonald-the-scarlet-ruse-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1973,
   "source": "https://quarterdeck.commanderbond.net/t/007-christmas-presents/1847?page=7"
  }
 ],
 "John D. MacDonald::Other Times, Other Worlds": [
  {
   "file": "john-d-macdonald-other-times-other-worlds-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1978,
   "source": "https://pictures.abebooks.com/isbn/9780449140376-us.jpg"
  }
 ],
 "John D. MacDonald::Ballroom of the Skies": [
  {
   "file": "john-d-macdonald-ballroom-of-the-skies-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1952,
   "source": "https://www.abebooks.com/first-edition/BALLROOM-SKIES-MacDonald-John-D-Greenberg/31329175616/bd"
  },
  {
   "file": "john-d-macdonald-ballroom-of-the-skies-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1968,
   "source": "https://www.auctionninja.com/waterbury-auction-gallery/product/ulp-fiction-era-classics-including-sci-fi-asimov-1191092.html"
  }
 ],
 "John D. MacDonald::The Last One Left": [
  {
   "file": "john-d-macdonald-the-last-one-left-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1966,
   "source": "https://www.abebooks.com/first-edition/32509189049/bd"
  },
  {
   "file": "john-d-macdonald-the-last-one-left-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1968,
   "source": "https://bookbot.pl/a/1434"
  }
 ],
 "John D. MacDonald::Condominium": [
  {
   "file": "john-d-macdonald-condominium-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1977,
   "source": "https://www.abebooks.com/signed-first-edition/Condominium-MacDonald-John-D-Lippincott-Philadelphia/31801140282/bd"
  },
  {
   "file": "john-d-macdonald-condominium-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1977,
   "source": "https://picclick.ca/A-Tan-and-Sandy-Silence-By-John-D-165666687532.html"
  }
 ],
 "John D. MacDonald::One More Sunday": [
  {
   "file": "john-d-macdonald-one-more-sunday-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1984,
   "source": "https://www.abebooks.com/signed-first-edition/Sunday-John-MacDonald-Knopf/31552606790/bd"
  },
  {
   "file": "john-d-macdonald-one-more-sunday-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1985,
   "source": "https://www.royalbooks.com/pages/books/109019/john-d-macdonald/one-more-sunday-softcover"
  }
 ],
 "John D. MacDonald::Barrier Island": [
  {
   "file": "john-d-macdonald-barrier-island-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1986,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  },
  {
   "file": "john-d-macdonald-barrier-island-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1987,
   "source": "https://picclick.com/Barrier-Island-3-by-John-D-364454553742.html"
  }
 ],
 "John D. MacDonald::The Turquoise Lament": [
  {
   "file": "john-d-macdonald-the-turquoise-lament-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1973,
   "source": "https://www.abebooks.com/first-edition/Turquoise-Lament-John-D-MacDonald-J.B/31711720612/bd"
  },
  {
   "file": "john-d-macdonald-the-turquoise-lament-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1974,
   "source": "https://bookbot.pl/a/1434"
  }
 ],
 "John D. MacDonald::The Dreadful Lemon Sky": [
  {
   "file": "john-d-macdonald-the-dreadful-lemon-sky-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1975,
   "source": "https://www.abebooks.com/first-edition/Dreadful-Lemon-Sky-MacDonald-John-D/31711049023/bd"
  },
  {
   "file": "john-d-macdonald-the-dreadful-lemon-sky-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1976,
   "source": "https://www.paperbackswap.com/Dreadful-Lemon-Sky-John-D-MacDonald/book/316515/"
  }
 ],
 "John D. MacDonald::The Empty Copper Sea": [
  {
   "file": "john-d-macdonald-the-empty-copper-sea-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1978,
   "source": "https://www.abebooks.com/first-edition/Empty-Copper-Sea-First-Edition-MacDonald/32538270534/bd"
  },
  {
   "file": "john-d-macdonald-the-empty-copper-sea-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1978,
   "source": "https://pictures.abebooks.com/isbn/9780449141496-us.jpg"
  }
 ],
 "John D. MacDonald::The Green Ripper": [
  {
   "file": "john-d-macdonald-the-green-ripper-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1979,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  },
  {
   "file": "john-d-macdonald-the-green-ripper-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1980,
   "source": "https://www.etsy.com/ca-fr/listing/4325004977/john-d-macdonald-the-green-ripper-travis"
  }
 ],
 "John D. MacDonald::Free Fall in Crimson": [
  {
   "file": "john-d-macdonald-free-fall-in-crimson-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1981,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  },
  {
   "file": "john-d-macdonald-free-fall-in-crimson-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1982,
   "source": "https://bananabooks.com/_next/image?url=https%3A%2F%2Fbananabooksblobstore.blob.core.windows.net%2Fbanana-prod%2F9780449144411&w=1080&q=75"
  }
 ],
 "John D. MacDonald::Cinnamon Skin": [
  {
   "file": "john-d-macdonald-cinnamon-skin-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://www.abebooks.com/signed-first-edition/Cinnamon-Skin-MacDonald-John-D-Harper/31096865311/bd"
  },
  {
   "file": "john-d-macdonald-cinnamon-skin-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1983,
   "source": "https://pictures.abebooks.com/isbn/9780449125052-us.jpg"
  }
 ],
 "John D. MacDonald::The Good Old Stuff": [
  {
   "file": "john-d-macdonald-the-good-old-stuff-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://www.showlettwestbooks.com/products/author/MacDonald, John D."
  },
  {
   "file": "john-d-macdonald-the-good-old-stuff-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1983,
   "source": "https://pictures.abebooks.com/isbn/9780449125632-us.jpg"
  }
 ],
 "Elmore Leonard::Forty Lashes Less One": [
  {
   "file": "elmore-leonard-forty-lashes-less-one-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1972,
   "source": "https://pictures.abebooks.com/isbn/9780552669283-us.jpg"
  },
  {
   "file": "elmore-leonard-forty-lashes-less-one-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1990,
   "source": "https://pictures.abebooks.com/isbn/9780896212435-us.jpg"
  }
 ],
 "Elmore Leonard::The Switch": [
  {
   "file": "elmore-leonard-the-switch-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1978,
   "source": "https://pictures.abebooks.com/isbn/9780553118858-us.jpg"
  }
 ],
 "Elmore Leonard::Gunsights": [
  {
   "file": "elmore-leonard-gunsights-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1979,
   "source": "https://pictures.abebooks.com/isbn/9780553128888-us.jpg"
  },
  {
   "file": "elmore-leonard-gunsights-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1988,
   "source": "https://pictures.abebooks.com/isbn/9780896211353-us.jpg"
  }
 ],
 "Elmore Leonard::Cat Chaser": [
  {
   "file": "elmore-leonard-cat-chaser-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://pictures.abebooks.com/isbn/9780877953982-us.jpg"
  },
  {
   "file": "elmore-leonard-cat-chaser-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1983,
   "source": "https://pictures.abebooks.com/isbn/9780380646425-us.jpg"
  }
 ],
 "Elmore Leonard::Bandits": [
  {
   "file": "elmore-leonard-bandits-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://pictures.abebooks.com/isbn/9780877958413-us.jpg"
  }
 ],
 "Elmore Leonard::Touch": [
  {
   "file": "elmore-leonard-touch-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://pictures.abebooks.com/isbn/9780877959052-us.jpg"
  }
 ],
 "Elmore Leonard::Picket Line": [
  {
   "file": "elmore-leonard-picket-line-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2025,
   "source": "https://pictures.abebooks.com/isbn/9780063389366-us.jpg"
  },
  {
   "file": "elmore-leonard-picket-line-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2026,
   "source": "https://pictures.abebooks.com/isbn/9780063389380-us.jpg"
  }
 ],
 "Elmore Leonard::The Law at Randado": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-the-law-at-randado-hardcover.jpg",
   "source": "https://www.bibliomania.ws/pages/books/95835/elmore-leonard/the-law-at-randado",
   "year": 1954,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-the-law-at-randado-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1956,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=15396139194"
  }
 ],
 "Elmore Leonard::Escape from Five Shadows": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-escape-from-five-shadows-hardcover.jpg",
   "source": "https://www.vialibri.net/years/books/97436628/1956-leonard-elmore-escape-from-five-shadows",
   "year": 1956,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-escape-from-five-shadows-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1957,
   "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=30446721528"
  }
 ],
 "Elmore Leonard::The Big Bounce": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-the-big-bounce-hardcover.jpg",
   "source": "https://www.rrauction.com/auctions/lot-detail/346613906610479-elmore-leonard-2-signed-books/",
   "year": 1989,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-the-big-bounce-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1969,
   "source": "https://www.abebooks.com/first-edition/Big-Bounce-PBO-Literature-LEONARD-Elmore/30992251451/bd"
  }
 ],
 "Elmore Leonard::Valdez Is Coming": [
  {
   "format": "paperback",
   "file": "elmore-leonard-valdez-is-coming-paperback.jpg",
   "source": "https://www.existentialennui.com/2013/08/book-review-valdez-is-coming-by-elmore.html",
   "year": 1970,
   "label": "Mass Market"
  },
  {
   "file": "elmore-leonard-valdez-is-coming-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://pictures.abebooks.com/isbn/9780896218079-us.jpg"
  }
 ],
 "Elmore Leonard::Fifty-Two Pickup": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-fifty-two-pickup-hardcover.jpg",
   "source": "https://www.whohou.com/listing/e/315970158531",
   "year": 1974,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-fifty-two-pickup-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1975,
   "source": "https://picclick.ca/track/306909529802"
  }
 ],
 "Elmore Leonard::Mr. Majestyk": [
  {
   "format": "paperback",
   "file": "elmore-leonard-mr-majestyk-paperback.jpg",
   "source": "https://www.juliensauctions.com/",
   "year": 1974,
   "label": "Mass Market"
  },
  {
   "file": "elmore-leonard-mr-majestyk-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2002,
   "source": "https://pictures.abebooks.com/isbn/9781587243202-us.jpg"
  }
 ],
 "Elmore Leonard::Unknown Man No. 89": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-unknown-man-no-89-hardcover.jpg",
   "source": "https://en.wikipedia.org/wiki/Unknown_Man_No._89",
   "year": 1977,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-unknown-man-no-89-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1978,
   "source": "https://pictures.abebooks.com/isbn/9780440191353-us.jpg"
  }
 ],
 "Elmore Leonard::LaBrava": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-labrava-hardcover.jpg",
   "source": "https://en.wikipedia.org/wiki/La_Brava_(novel)",
   "year": 1983,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-labrava-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1984,
   "source": "https://pictures.abebooks.com/isbn/9780380692378-us.jpg"
  }
 ],
 "Elmore Leonard::Glitz": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-glitz-hardcover.jpg",
   "source": "https://en.wikipedia.org/wiki/Glitz_(novel)",
   "year": 1985,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-glitz-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://pictures.abebooks.com/isbn/9780446329200-us.jpg"
  }
 ],
 "Elmore Leonard::Get Shorty": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-get-shorty-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780385301411-us.jpg",
   "year": 1990,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-get-shorty-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1991,
   "source": "https://pictures.abebooks.com/isbn/9780440209805-us.jpg"
  }
 ],
 "Elmore Leonard::Tishomingo Blues": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-tishomingo-blues-hardcover.jpg",
   "source": "https://elmoreleonard.com/index.php?/TheCompleteWorks",
   "year": 2002,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-tishomingo-blues-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 2003,
   "source": "https://pictures.abebooks.com/isbn/9780060083946-us.jpg"
  }
 ],
 "Elmore Leonard::A Coyote's in the House": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-a-coyotes-in-the-house-hardcover.jpg",
   "source": "https://elmoreleonard.com/index.php?/TheCompleteWorks",
   "year": 2004,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-a-coyotes-in-the-house-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2005,
   "source": "https://pictures.abebooks.com/isbn/9780060544058-us.jpg"
  }
 ],
 "Elmore Leonard::Mr. Paradise": [
  {
   "format": "paperback",
   "file": "elmore-leonard-mr-paradise-paperback.jpg",
   "source": "https://www.publishersweekly.com/9780060083953",
   "year": 2005,
   "label": "Mass Market"
  },
  {
   "file": "elmore-leonard-mr-paradise-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2004,
   "source": "https://pictures.abebooks.com/isbn/9780060083953-us.jpg"
  }
 ],
 "Elmore Leonard::Djibouti": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-djibouti-hardcover.jpg",
   "source": "https://en.wikipedia.org/wiki/Djibouti_(novel)",
   "year": 2010,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-djibouti-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2011,
   "source": "https://pictures.abebooks.com/isbn/9780061735219-us.jpg"
  }
 ],
 "Elmore Leonard::Raylan": [
  {
   "format": "hardcover",
   "file": "elmore-leonard-raylan-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780062119469-us.jpg",
   "year": 2012,
   "label": "Hardcover"
  },
  {
   "file": "elmore-leonard-raylan-paperback.jpg",
   "format": "paperback",
   "label": "Trade",
   "year": 2012,
   "source": "https://pictures.abebooks.com/isbn/9780062119476-us.jpg"
  }
 ],
 "Robert Bloch::Out of My Head": [
  {
   "file": "robert-bloch-out-of-my-head-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1986,
   "source": "https://pictures.abebooks.com/isbn/9780915368303-us.jpg"
  }
 ],
 "Robert Bloch::Lost in Time and Space with Lefty Feep, Volume One": [
  {
   "file": "robert-bloch-lost-in-time-and-space-with-lefty-feep-volume-one-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1987,
   "source": "https://pictures.abebooks.com/isbn/9780940064027-us.jpg"
  }
 ],
 "Robert Bloch::Psycho": [
  {
   "format": "hardcover",
   "file": "robert-bloch-psycho-hardcover.jpg",
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=233&orderBy=author&recordsLength=25&p=5",
   "year": 1959,
   "label": "Hardcover"
  },
  {
   "file": "robert-bloch-psycho-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1960,
   "source": "https://pictures.abebooks.com/inventory/9961348086.jpg"
  }
 ],
 "Robert Bloch::The Dead Beat": [
  {
   "format": "hardcover",
   "file": "robert-bloch-the-dead-beat-hardcover.jpg",
   "source": "https://www.jwkbooks.com/searchResults.php?action=browse&category_id=214&orderBy=author&recordsLength=25&p=8",
   "year": 1960,
   "label": "Hardcover"
  },
  {
   "file": "robert-bloch-the-dead-beat-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1961,
   "source": "https://dpspbs.cdn.bibliopolis.com/pictures/3527.jpg"
  }
 ],
 "Robert Bloch::Blood Runs Cold": [
  {
   "format": "hardcover",
   "file": "robert-bloch-blood-runs-cold-hardcover.jpg",
   "source": "https://www.robertbloch.net/uploads/1/4/5/4/145484317/blood-runs-cold-cover.png",
   "year": 1961,
   "label": "Hardcover"
  },
  {
   "file": "robert-bloch-blood-runs-cold-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1963,
   "source": "https://pictures.abebooks.com/inventory/32316804975.jpg"
  }
 ],
 "Robert Bloch::Dragons and Nightmares": [
  {
   "format": "hardcover",
   "file": "robert-bloch-dragons-and-nightmares-hardcover.jpg",
   "source": "https://jwkbooks.cdn.bibliopolis.com/pictures/37176.jpg?width=1200&height=1600&fit=bounds&v=1681493500",
   "year": 1969,
   "label": "Hardcover"
  },
  {
   "file": "robert-bloch-dragons-and-nightmares-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1969,
   "source": "https://pictures.abebooks.com/isbn/9781500010607-us.jpg"
  }
 ],
 "Robert Bloch::Night-World": [
  {
   "format": "hardcover",
   "file": "robert-bloch-night-world-hardcover.jpg",
   "source": "https://www.robertbloch.net/night-world.html",
   "year": 1972,
   "label": "Hardcover"
  },
  {
   "file": "robert-bloch-night-world-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1973,
   "source": "https://pictures.abebooks.com/isbn/9780449018453-us.jpg"
  }
 ],
 "Robert Bloch::American Gothic": [
  {
   "format": "hardcover",
   "file": "robert-bloch-american-gothic-hardcover.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1974,
   "label": "Hardcover"
  },
  {
   "file": "robert-bloch-american-gothic-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1975,
   "source": "https://pictures.abebooks.com/isbn/9780449228272-us.jpg"
  }
 ],
 "Robert Bloch::Strange Eons": [
  {
   "format": "hardcover",
   "file": "robert-bloch-strange-eons-hardcover.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1978,
   "label": "Hardcover"
  },
  {
   "file": "robert-bloch-strange-eons-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1979,
   "source": "https://pictures.abebooks.com/isbn/9780523404479-us.jpg"
  }
 ],
 "Robert Bloch::Psycho II": [
  {
   "format": "hardcover",
   "file": "robert-bloch-psycho-ii-hardcover.jpg",
   "source": "https://www.robertbloch.net/psycho-ii.html",
   "year": 1982,
   "label": "Hardcover"
  },
  {
   "file": "robert-bloch-psycho-ii-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1982,
   "source": "https://pictures.abebooks.com/isbn/9780446908047-us.jpg"
  }
 ],
 "Robert Bloch::The Night of the Ripper": [
  {
   "format": "hardcover",
   "file": "robert-bloch-the-night-of-the-ripper-hardcover.jpg",
   "source": "https://www.robertbloch.net/night-of-the-ripper.html",
   "year": 1984,
   "label": "Hardcover"
  },
  {
   "file": "robert-bloch-the-night-of-the-ripper-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://pictures.abebooks.com/isbn/9780812500707-us.jpg"
  }
 ],
 "Robert Bloch::Lori": [
  {
   "format": "hardcover",
   "file": "robert-bloch-lori-hardcover.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1989,
   "label": "Hardcover"
  },
  {
   "file": "robert-bloch-lori-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1990,
   "source": "https://pictures.abebooks.com/isbn/9780812506105-us.jpg"
  }
 ],
 "Robert Bloch::Psycho House": [
  {
   "format": "hardcover",
   "file": "robert-bloch-psycho-house-hardcover.jpg",
   "source": "https://www.robertbloch.net/psycho-house.html",
   "year": 1990,
   "label": "Hardcover"
  },
  {
   "file": "robert-bloch-psycho-house-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1991,
   "source": "https://pictures.abebooks.com/isbn/9780812509199-us.jpg"
  }
 ],
 "Robert Bloch::The Jekyll Legacy": [
  {
   "format": "paperback",
   "file": "robert-bloch-the-jekyll-legacy-paperback.jpg",
   "source": "https://www.robertbloch.net/novels.html",
   "year": 1991,
   "label": "Mass Market"
  },
  {
   "file": "robert-bloch-the-jekyll-legacy-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1990,
   "source": "https://pictures.abebooks.com/isbn/9780312850371-us.jpg"
  }
 ],
 "J.G. Ballard::The Four-Dimensional Nightmare": [
  {
   "file": "j-g-ballard-the-four-dimensional-nightmare-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1963,
   "source": "https://www.abebooks.com/first-edition/Four-Dimensional-Nightmare-J-G-Ballard-Victor/32496900275/bd"
  }
 ],
 "J.G. Ballard::The Burning World": [
  {
   "file": "j-g-ballard-the-burning-world-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1964,
   "source": "https://www.ebay.com.sg/itm/147656972785?itmmeta=01M6QB473QRVJ7756HREGGSPMP&hash=item22610a99f1:g:BpMAAeSwgfhq43E9"
  }
 ],
 "J.G. Ballard::Terminal Beach": [
  {
   "file": "j-g-ballard-terminal-beach-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1964,
   "source": "https://www.abebooks.com/signed-first-edition/Terminal-Beach-Ballard-J.G-Berkley/31920461220/bd"
  }
 ],
 "J.G. Ballard::The Terminal Beach": [
  {
   "file": "j-g-ballard-the-terminal-beach-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1977,
   "source": "https://www.ebay.ie/itm/276940404963?itmmeta=01KBXF2SVJW4XE74ZDSDHQK6Q1&hash=item407aef38e3:g:mBUAAOSwg6tn0SM1"
  }
 ],
 "J.G. Ballard::The Day of Forever": [
  {
   "file": "j-g-ballard-the-day-of-forever-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1967,
   "source": "https://www.ebay.ie/itm/198781637119?itmmeta=01M7G2X39VEA48WE79JYMCF61J&hash=item2e484f11ff:g:zB0AAeSwrX9qxlSH"
  }
 ],
 "J.G. Ballard::The Disaster Area": [
  {
   "file": "j-g-ballard-the-disaster-area-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1967,
   "source": "https://www.abebooks.com/first-edition/Disaster-Area-G-Ballard-Jonathan-Cape/31493496786/bd"
  }
 ],
 "J.G. Ballard::The Overloaded Man": [
  {
   "file": "j-g-ballard-the-overloaded-man-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1967,
   "source": "https://www.abebooks.com/first-edition/Overloaded-Man-Ballard-J.G-Panther/22671651894/bd"
  }
 ],
 "J.G. Ballard::The Drowned World": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-the-drowned-world-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780871404060-us.jpg",
   "year": 2012,
   "label": "Hardcover"
  },
  {
   "file": "j-g-ballard-the-drowned-world-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1962,
   "source": "https://www.commoncrowbooks.com/searchResults.php?category_id=323&action=browse&orderBy"
  }
 ],
 "J.G. Ballard::The Crystal World": [
  {
   "format": "hardcover",
   "file": "j-g-ballard-the-crystal-world-hardcover.jpg",
   "source": "https://www.abebooks.com/CRYSTAL-WORLD-Ballard-James-Graham-Farrar/31252762960/bd",
   "year": 1966,
   "label": "Hardcover"
  },
  {
   "file": "j-g-ballard-the-crystal-world-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1967,
   "source": "https://www.ebay.com.my/itm/206472138819?itmmeta=01M7Q8SEHDD7VNXJV4AZ8D0TZE&hash=item3012b2d043:g:fmgAAeSwsqlqdao0"
  }
 ],
 "Frederick Forsyth::The Shepherd": [
  {
   "file": "frederick-forsyth-the-shepherd-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1976,
   "source": "https://pictures.abebooks.com/isbn/9780670639694-us.jpg"
  },
  {
   "file": "frederick-forsyth-the-shepherd-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1977,
   "source": "https://archive.org/details/shepherd00fors"
  }
 ],
 "Frederick Forsyth::No Comebacks": [
  {
   "file": "frederick-forsyth-no-comebacks-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://pictures.abebooks.com/isbn/9780670514205-us.jpg"
  },
  {
   "file": "frederick-forsyth-no-comebacks-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1983,
   "source": "https://pictures.abebooks.com/isbn/9780553231052-us.jpg"
  }
 ],
 "Frederick Forsyth::The Fourth Protocol": [
  {
   "file": "frederick-forsyth-the-fourth-protocol-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1984,
   "source": "https://archive.org/details/fourthprotocol00forsrich"
  }
 ],
 "Frederick Forsyth::The Deceiver": [
  {
   "file": "frederick-forsyth-the-deceiver-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1991,
   "source": "https://pictures.abebooks.com/isbn/9780553073195-us.jpg"
  },
  {
   "file": "frederick-forsyth-the-deceiver-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1992,
   "source": "https://archive.org/details/deceiver0000fred"
  }
 ],
 "Frederick Forsyth::The Day of the Jackal": [
  {
   "format": "paperback",
   "file": "frederick-forsyth-the-day-of-the-jackal-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780553142808-us.jpg",
   "year": 1972,
   "label": "Mass Market"
  },
  {
   "file": "frederick-forsyth-the-day-of-the-jackal-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1971,
   "source": "https://thefirstedition.com/product/the-day-of-the-jackal/"
  }
 ],
 "Frederick Forsyth::The Odessa File": [
  {
   "format": "hardcover",
   "file": "frederick-forsyth-the-odessa-file-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780670520428-us.jpg",
   "year": 1972,
   "label": "Hardcover"
  },
  {
   "file": "frederick-forsyth-the-odessa-file-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1974,
   "source": "https://archive.org/details/odessafilebantam0000fred"
  }
 ],
 "Frederick Forsyth::The Dogs of War": [
  {
   "format": "hardcover",
   "file": "frederick-forsyth-the-dogs-of-war-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780670277537-us.jpg",
   "year": 1974,
   "label": "Hardcover"
  },
  {
   "file": "frederick-forsyth-the-dogs-of-war-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1975,
   "source": "https://archive.org/details/dogsofwar00fors"
  }
 ],
 "Frederick Forsyth::The Negotiator": [
  {
   "format": "hardcover",
   "file": "frederick-forsyth-the-negotiator-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780553053616-us.jpg",
   "year": 1989,
   "label": "Hardcover"
  },
  {
   "file": "frederick-forsyth-the-negotiator-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1990,
   "source": "https://archive.org/details/negotiator0000fors"
  }
 ],
 "Frederick Forsyth::The Veteran": [
  {
   "format": "paperback",
   "file": "frederick-forsyth-the-veteran-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780312983420-us.jpg",
   "year": 2003,
   "label": "Mass Market"
  },
  {
   "file": "frederick-forsyth-the-veteran-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 2001,
   "source": "https://archive.org/details/veteranfiveheart0000fors"
  }
 ],
 "Christopher Hyde::The Tenth Crusade": [
  {
   "file": "christopher-hyde-the-tenth-crusade-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1983,
   "source": "https://pictures.abebooks.com/inventory/15033986542._SL500_.jpg"
  }
 ],
 "Christopher Hyde::Styx": [
  {
   "format": "paperback",
   "file": "christopher-hyde-styx-paperback.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780867211733-us.jpg",
   "year": 1982,
   "label": "Mass Market"
  },
  {
   "file": "christopher-hyde-styx-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1982,
   "source": "https://pictures.abebooks.com/inventory/32330174169._SL500_.jpg"
  }
 ],
 "Christopher Hyde::Maxwell's Train": [
  {
   "format": "hardcover",
   "file": "christopher-hyde-maxwells-train-hardcover.jpg",
   "source": "https://pictures.abebooks.com/isbn/9780002228442-us.jpg",
   "year": 1984,
   "label": "Hardcover"
  },
  {
   "file": "christopher-hyde-maxwells-train-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1986,
   "source": "https://pictures.abebooks.com/isbn/9780553255713-us.jpg"
  }
 ],
 "James Hadley Chase::Well Now, My Pretty": [
  {
   "file": "james-hadley-chase-well-now-my-pretty-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1972,
   "source": "https://pictures.abebooks.com/isbn/9780671757205-us.jpg"
  }
 ],
 "James Hadley Chase::You've Got It Coming": [
  {
   "file": "james-hadley-chase-youve-got-it-coming-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1973,
   "source": "https://pictures.abebooks.com/isbn/9780671757397-us.jpg"
  }
 ],
 "James Hadley Chase::The Guilty Are Afraid": [
  {
   "file": "james-hadley-chase-the-guilty-are-afraid-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1959,
   "source": "https://www.abebooks.com/GUILTY-AFRAID-James-Hadley-Chase-Signet/31963740763/bd"
  }
 ],
 "James Hadley Chase::Safer Dead": [
  {
   "file": "james-hadley-chase-safer-dead-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1955,
   "source": "https://www.abebooks.com/Maid-Murder-Dead-Ringer-Ozaki-Milton/32365292820/bd"
  }
 ],
 "James Hadley Chase::Not Safe to Be Free": [
  {
   "file": "james-hadley-chase-not-safe-to-be-free-paperback.jpg",
   "format": "paperback",
   "label": "Mass Market",
   "year": 1958,
   "source": "https://www.ebay.ie/itm/195428116526"
  }
 ],
 "James Hadley Chase::I'll Bury My Dead": [
  {
   "file": "james-hadley-chase-ill-bury-my-dead-hardcover.jpg",
   "format": "hardcover",
   "label": "Hardcover",
   "year": 1954,
   "source": "https://jamesreasoner.blogspot.com/2023/07/ill-bury-my-dead-james-hadley-chase.html"
  }
 ]
});
