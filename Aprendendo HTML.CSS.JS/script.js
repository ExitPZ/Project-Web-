//criacao de uma timeline do GSAP com animacoes sincronizadas com o scroloiing
gsap.registerPlugin(ScrollTrigger);

var tl = gsap.timeline({
    scrollTrigger:{
        trigger: '.two',
        start: '0% 95%',
        end: '70% 50%',
        scrub: true,
    },

});

tl.to(
    '#fanta',
    {
        top: '120%', // move o elemento com id fanta para 120% do topo
        left: '0%',
    },
    'orange'
); // noemado estre trecho de animacoa como 'orange' para sincronizacao 

tl.to(
    '#orange-cut',
    {
        top: '160%', // move o elemento com id orange-cut para 160% do topo
        left: '23%', // move o elemento para 23% para a aesquerda 
    },
    'orange'
); 


tl.to(
    '#orange',
    {
        widht: '15%',
        top: '160%',
        right: '10%',
    },
    'orange'
);
tl.to(
    '#leaf',
    {
        top: '100%', 
        rotate: '530deg',
        left: '70%', 
    },
    'orange'
); 

tl.to(
    '#leaf2',
    {
        top: '110%',
        rotate: '530deg',
        left: '0%',  
    },
    'orange'
); 

//segunda timeline

var tl2 = gsap.timeline({
    scrollTrigger:{
        trigger: '.three',
        start: '0% 95%',
        end: '20% 30%',// fim da animacao (topo da tela atinge 50% da altura quando estiver 20% da secao . three)
        scrub: true,
        markers: true, //depuracao
    },

});

tl2.from(
    '.lemon1',
     { 
        rotate: '-90deg',
        left:'-100%',
        top:'110%',

    },
    'ca'
);

tl2.from(
    '#cocacola',
    {
        rotate: '-90deg',
        top: '110%',
        left: '-100%',

    },
    'ca'
);

tl2.from(
    '.lemon2',
     { 
        rotate: '90deg',
        left: '100%',
        top: '110%',

    },
    'ca'
);

tl2.from(
    '#pepsi',
     { 
        rotate: '90deg',
        left: '100%',
        top: '110%',

    },
    'ca'
);

tl2.to(
    '#orange-cut',
    {
        width: '18%',
        left: '41%',
        top: '204%',
    },
    'ca'
)

tl2.to(
    '#fanta',
    {
        scale: 0.85,  
        left: '30%',
        top: '210%',
        
    },
    'ca'
)