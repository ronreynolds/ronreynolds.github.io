$(document).ready(function(){

	$.fn.getBlockId = function () {
		if ($(this).is('.block')) 
			return $(this).attr('id').substr(1);
		else 
			return $(this).parents('.block').attr('id').substr(1);	
	}
	
	// remember user's custom settings ------------------------------------------

	user_blocks = new Array ();
 	if ($.cookie('charmap_user_blocks')) {
		user_blocks = $.cookie('charmap_user_blocks').split(',');
	} else {
		$('.block').each(function(i){
			var id = $(this).getBlockId();
			user_blocks.push(id);
		});
	}
	
// 	alert (user_blocks);
	function saveBlocks () {
		$.cookie('charmap_user_blocks', user_blocks.join(','), {path:'/', expires:365});
	}


	// rememberer ---------------------------------------------------------------

	// saving cookie
	function remember () {
		$.cookie('charmap_rememberer', $('#rememberer').val(), {path:'/', expires:365});
	}

	// loading cookie
	$('#rememberer').text($.cookie('charmap_rememberer'));
	

	// making char clickable, onclick copy it to rememberer

	$('li.char > span').livequery(function(){
		$(this)
			.addClass('functional')
			.click(function(){
				$('#rememberer').val($('#rememberer').val() + $(this).text());
				remember();
			});
	});


	// make rememberer editable manually
	$('#rememberer').keypress(function(){
		remember();
	});



	// adding new block ------------------------------------------------------------

	$('.add-new-block select').change(function(){
		// @todo loading animation
		if ($(this).val () != '') {
			$.get(
				"part.get_table.php",
				{block: $(this).val()},
				function(data) {
					$('#new').append(data);
				});
		
			user_blocks.push($(this).val());
			saveBlocks();
		}

		$(this).children('option[value=' + $(this).val() + ']').addClass('used');
		$(this).val('');

	});
	

	// add-new-block selectbox - fade to grey used options ----------------------------------

	$('.block').each(function(i){
		$('option[value='+ $(this).getBlockId() +']').addClass('used');
	});
	
	


	// expand / collapse / remove effects on blocks -----------------------------

	$('.block h2').livequery(function(){
		
		// prepatation
		$(this).
		prepend('<small class="arrow open">▼</small><small class="arrow closed">►</small>')
		.children('.arrow.closed')
			.hide()
			.end()
		
		// toggling
		.wrapInner('<span></span>')
		.children('span')
			.addClass('functional')
			.click(function(){
				$(this).parents('h2').next('.table')
					.slideToggle('fast');
				$('.arrow', $(this).parents('h2'))
					.toggle();
				})
			.end()
		
		// deletion
		.children('.delete-button')
			.click(function(){
				$(this).parents('.block').fadeOut();
				
				var id = $(this).getBlockId();
				user_blocks.splice(user_blocks.indexOf(id), 1);
				saveBlocks();
				
				$('option[value='+ id +']').removeClass('used');
			})
			.end();
			
	});


	// quicksearch --------------------------------------------------------------

	
	// @todo not working for ajax content
	$(document).livequery(function(){
		$('ol.table .html-entity').quicksearch({
			position: 'after',
			attached: '#add-this',
			loaderImg: 'img/grey-icon-working.png',
			labelText: '<span title="checks only the verbose HTML entity">Filter α</span>',
			hideElement: 'grandparent',
			delay:600
		});
	});
	
	// service stuff -----------------------------------------------------------
	
	$('.clean-settings').click(function(){
		$.cookie('charmap_user_blocks', null, { path: '/' });
	});
	
	$('.clean-rememberer').click(function(){
		$.cookie('charmap_rememberer', null, { path: '/' });
	});	
	
	
// 	$('#quicksearch input[type=text]').livequery(function(){
// 		$(this).after('<img src="img/grey-icon-cross.png" class="functional reset">');
// 	});
	
// 	$('#quicksearch .reset').livequery(function(){
// 		$(this).click(function(){
// 			$(this).parents('form').children('input[type=text]').val('');
// 		});
// 	});


});

// (c) Jeffrey Larson - http://www.jeffothy.com/weblog/clipboard-copy / modified / not working?

// function copy(inElement, text) {
//   if (inElement.createTextRange) {
//     var range = inElement.createTextRange();
//     if (range && BodyLoaded==1)
//       range.execCommand('Copy');
//   } else {
//     var flashcopier = 'flashcopier';
//     if(!document.getElementById(flashcopier)) {
//       var divholder = document.createElement('div');
//       divholder.id = flashcopier;
//       document.body.appendChild(divholder);
//     }
//     document.getElementById(flashcopier).innerHTML = '';
//     var divinfo = '<embed src="js/_clipboard.swf" FlashVars="clipboard='+encodeURIComponent(text)+'" width="0" height="0" type="application/x-shockwave-flash"></embed>';
//     document.getElementById(flashcopier).innerHTML = divinfo;
//   }
// }
