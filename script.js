$(document).ready(function(){
  console.log("jQuery is ready!");


  $("#change-content").click(function(){
    $("#by-id").text("Changed by .text() — now bold and colored!");
    $(".by-class").html("<em>Changed by .html()</em>");
    $("#main-title").css({"color":"#2a7ae2","text-transform":"uppercase"});
  });


  $("#hide-btn").click(()=>$("#vis-paragraph").hide(400));
  $("#show-btn").click(()=>$("#vis-paragraph").show(400));
  $("#toggle-btn").click(()=>$("#vis-paragraph").toggle(400));


  $("#fade-in").click(()=>$("#demo-img").fadeIn(600));
  $("#fade-out").click(()=>$("#demo-img").fadeOut(600));
  $("#fade-toggle").click(()=>$("#demo-img").fadeToggle(600));


  $("#slide-up").click(()=>$("#panel").slideUp(500));
  $("#slide-down").click(()=>$("#panel").slideDown(500));
  $("#slide-toggle").click(()=>$("#panel").slideToggle(500));


  let counter = 3;
  $("#add-item").click(()=>$("#item-list").append(`<li>Item ${++counter}</li>`));
  $("#remove-item").click(()=>$("#item-list li").last().remove());


  $("#change-src").click(function(){
    let img = $("#attr-img");
    img.attr("src", img.attr("src").includes("images/whitebear.jpeg")
      ? "images/northernlights.jpg"
      : "images/whitebear.jpeg");
  });

  $("#change-href").click(function(){
    let link = $("#dyn-link");
    let current = link.attr("href");
    link.attr("href", current.includes("w3schools.com") ? "https://github.com/" : "https://www.w3schools.com/");
    link.text("Link → " + link.attr("href"));
  });


  $("#name-input").on("input", ()=>$("#live-name").text($("#name-input").val()));
  $("#email-input").on("input", ()=>$("#live-email").text($("#email-input").val()));


  $("#animate-size").click(function(){
    $("#box").animate({width:"160px",height:"160px",left:"120px"},700)
             .animate({opacity:0.6},300)
             .animate({width:"80px",height:"80px",left:"0px",opacity:1},700);
  });


  $("#seq-animate").click(function(){
    $("#seq-box").css({position:"relative"})
      .animate({left:"200px"},600)
      .animate({top:"120px"},600)
      .animate({width:"30px",height:"30px"},400)
      .animate({left:"0px",top:"0px",width:"50px",height:"50px"},600);
  });


  $("#combo-animate").click(function(){
    $("#combo-box").css({position:"relative"})
      .animate({left:"180px",top:"60px",width:"160px",height:"160px",opacity:0.4},900)
      .animate({left:"0px",top:"0px",width:"50px",height:"50px",opacity:1},900);
  });

  
  $(".thumb").click(function(){
    const src = $(this).data("large");
    $("#large-img").fadeOut(250, function(){
      $(this).attr("src", src).fadeIn(300);
    });
    $(".thumb").removeClass("active");
    $(this).addClass("active");
  });

  $(".thumb").first().addClass("active");
});