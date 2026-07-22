export function logger(){

	return {

		info(data:object){

			console.log(
				JSON.stringify({
					level:"info",
					time:new Date().toISOString(),
					...data
				})
			);

		},


		error(data:object){

			console.error(
				JSON.stringify({
					level:"error",
					time:new Date().toISOString(),
					...data
				})
			);

		}

	};

}